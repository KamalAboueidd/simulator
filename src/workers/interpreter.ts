import * as acorn from 'acorn';
import { CallStackFrame, MemoryHeapItem } from '../types/engine';

export class Interpreter {
  private ast: acorn.Node;
  private callStack: CallStackFrame[] = [];
  private memoryHeap: MemoryHeapItem[] = [];
  private generator: Generator | null = null;
  private onStep: (stack: CallStackFrame[], heap: MemoryHeapItem[], line: number) => void;
  private onLog: (logs: string[]) => void;

  constructor(
    code: string, 
    onStep: (stack: CallStackFrame[], heap: MemoryHeapItem[], line: number) => void,
    onLog: (logs: string[]) => void
  ) {
    this.ast = acorn.parse(code, { ecmaVersion: 2020, locations: true });
    this.onStep = onStep;
    this.onLog = onLog;
    
    // Initialize Global Scope
    this.callStack.push({
      id: 'global',
      functionName: 'Global Execution Context',
      line: 1,
      scope: {},
      args: []
    });

    this.generator = this.evaluate(this.ast);
  }

  public step(): boolean {
    if (!this.generator) return false;
    const result = this.generator.next();
    return !result.done;
  }

  private get currentScope() {
    return this.callStack[this.callStack.length - 1].scope;
  }

  private *evaluate(node: any): Generator<any, any, any> {
    if (!node) return;

    // Report step location if available
    if (node.loc) {
      this.onStep([...this.callStack], [...this.memoryHeap], node.loc.start.line);
      yield;
    }

    switch (node.type) {
      case 'Program':
        for (const statement of node.body) {
          yield* this.evaluate(statement);
        }
        break;
      
      case 'VariableDeclaration':
        for (const decl of node.declarations) {
          const value = decl.init ? yield* this.evaluate(decl.init) : undefined;
          this.currentScope[decl.id.name] = value;
          
          if (typeof value === 'object' && value !== null) {
            this.memoryHeap.push({
              id: `heap-${Date.now()}-${Math.random()}`,
              address: `0x${Math.floor(Math.random() * 0xFFFFFF).toString(16).padStart(6, '0')}`,
              type: Array.isArray(value) ? 'array' : 'object',
              value: value,
              size: 8
            });
          }
          
          if (node.loc) {
             this.onStep([...this.callStack], [...this.memoryHeap], node.loc.start.line);
             yield;
          }
        }
        break;

      case 'FunctionDeclaration':
        this.currentScope[node.id.name] = {
          type: 'function',
          node: node
        };
        break;

      case 'ExpressionStatement':
        yield* this.evaluate(node.expression);
        break;

      case 'CallExpression':
        if (node.callee.type === 'MemberExpression' && 
            node.callee.object.name === 'console' && 
            node.callee.property.name === 'log') {
          const args: any[] = [];
          for (const arg of node.arguments) {
            args.push(yield* this.evaluate(arg));
          }
          this.onLog([args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ')]);
          return;
        }

        const callee = yield* this.evaluate(node.callee);
        const args: any[] = [];
        for (const arg of node.arguments) {
          args.push(yield* this.evaluate(arg));
        }

        if (callee && callee.type === 'function') {
          const fnNode = callee.node;
          const newScope: Record<string, any> = {};
          
          // Map arguments to parameters
          fnNode.params.forEach((param: any, index: number) => {
            newScope[param.name] = args[index];
          });

          this.callStack.push({
            id: `fn-${Date.now()}`,
            functionName: fnNode.id.name,
            line: fnNode.loc?.start.line || 1,
            scope: newScope,
            args: args
          });

          this.onStep([...this.callStack], [...this.memoryHeap], fnNode.loc?.start.line || 1);
          yield;

          const result = yield* this.evaluate(fnNode.body);

          this.callStack.pop();
          this.onStep([...this.callStack], [...this.memoryHeap], node.loc?.end.line || 1);
          yield;

          return result;
        }
        break;

      case 'BlockStatement':
        for (const statement of node.body) {
          const result = yield* this.evaluate(statement);
          if (statement.type === 'ReturnStatement') {
            return result;
          }
        }
        break;

      case 'ReturnStatement':
        return yield* this.evaluate(node.argument);

      case 'BinaryExpression':
        const left = yield* this.evaluate(node.left);
        const right = yield* this.evaluate(node.right);
        switch (node.operator) {
          case '+': return left + right;
          case '-': return left - right;
          case '*': return left * right;
          case '/': return left / right;
          case '===': return left === right;
          case '==': return left == right;
          case '<': return left < right;
          case '>': return left > right;
          case '<=': return left <= right;
          case '>=': return left >= right;
        }
        break;

      case 'Identifier':
        // Resolve variable from call stack (simplistic scope resolution)
        for (let i = this.callStack.length - 1; i >= 0; i--) {
          if (this.callStack[i].scope.hasOwnProperty(node.name)) {
            return this.callStack[i].scope[node.name];
          }
        }
        return undefined;

      case 'Literal':
        return node.value;

      case 'ArrowFunctionExpression':
        return {
          type: 'function',
          node: { ...node, id: { name: 'anonymous' } }
        };

      default:
        console.warn('Unhandled AST node type:', node.type);
    }
  }
}
