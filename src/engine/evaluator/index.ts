import * as t from '@babel/types';
import { MemoryHeap } from '../heap/MemoryHeap';
import { CallStack } from '../stack/CallStack';
import { TaskQueue, MicrotaskQueue } from '../event-loop/TaskQueue';
import { TimerRegistry } from '../web-apis/TimerRegistry';
import { Environment } from '../runtime/Environment';

export interface EvaluatorContext {
  heap: MemoryHeap;
  stack: CallStack;
  taskQueue: TaskQueue;
  microtaskQueue: MicrotaskQueue;
  timerRegistry: TimerRegistry;
  getVirtualTime: () => number;
  onStep: (loc: t.SourceLocation | null) => void;
  onLog: (logs: string[]) => void;
  onPushExecutionContext: (ec: import('../../types/engine').ExecutionContext) => void;
  onPopExecutionContext: () => void;
}

export class ASTEvaluator {
  private ctx: EvaluatorContext;
  private currentEnv: Environment;

  constructor(ctx: EvaluatorContext, globalEnv: Environment) {
    this.ctx = ctx;
    this.currentEnv = globalEnv;
  }

  public *evaluate(node: t.Node | null): Generator<any, any, any> {
    if (!node) return undefined;

    // Report location
    if (node.loc) {
      this.ctx.onStep(node.loc);
      yield;
    }

    switch (node.type) {
      case 'File':
        return yield* this.evaluate(node.program);
      case 'Program':
        let lastValue;
        for (const stmt of node.body) {
          lastValue = yield* this.evaluate(stmt);
        }
        return lastValue;
      case 'ExpressionStatement':
        return yield* this.evaluate(node.expression);
      case 'VariableDeclaration':
        for (const decl of node.declarations) {
          const value = decl.init ? yield* this.evaluate(decl.init) : undefined;
          
          let declName = '';
          if (decl.id.type === 'Identifier') {
            declName = decl.id.name;
          }
          
          if (declName) {
             if (node.kind === 'var') {
               this.currentEnv.defineVariable(declName, value);
             } else {
               this.currentEnv.defineLexical(declName, value, node.kind === 'const');
             }
          }
          
          // Allocate complex types on heap
          if (typeof value === 'object' && value !== null) {
            this.ctx.heap.allocate(Array.isArray(value) ? 'array' : 'object', value);
          }

          if (node.loc) {
            this.ctx.onStep(node.loc);
            yield;
          }
        }
        return undefined;
      case 'FunctionDeclaration':
        if (node.id) {
          const fn = {
            type: 'function',
            node: node,
            env: this.currentEnv // Closure
          };
          this.currentEnv.defineVariable(node.id.name, fn);
        }
        return undefined;
      case 'CallExpression':
        return yield* this.evaluateCallExpression(node);
      case 'BinaryExpression':
        return yield* this.evaluateBinaryExpression(node);
      case 'AssignmentExpression': {
        const rightValue = yield* this.evaluate(node.right);
        if (node.left.type === 'Identifier') {
          if (!this.currentEnv.assign(node.left.name, rightValue)) {
            throw new ReferenceError(`${node.left.name} is not defined`);
          }
        } else if (node.left.type === 'MemberExpression') {
           const obj = yield* this.evaluate(node.left.object);
           const propName = node.left.computed 
               ? yield* this.evaluate(node.left.property)
               : (node.left.property.type === 'Identifier' ? node.left.property.name : String(yield* this.evaluate(node.left.property)));
               
           if (obj === undefined || obj === null) {
              throw new TypeError(`Cannot set properties of ${obj} (setting '${propName}')`);
           }
           obj[propName] = rightValue;
        } else {
           throw new Error(`Unsupported assignment target: ${node.left.type}`);
        }
        return rightValue;
      }
      case 'Identifier':
        return this.currentEnv.lookup(node.name);
      case 'NumericLiteral':
      case 'StringLiteral':
      case 'BooleanLiteral':
        return node.value;
      case 'ArrowFunctionExpression':
        return {
          type: 'function',
          node: node,
          env: this.currentEnv
        };
      case 'BlockStatement':
        // New block scope
        const blockEnv = new Environment(this.currentEnv);
        const prevEnv = this.currentEnv;
        this.currentEnv = blockEnv;
        let blockResult;
        for (const stmt of node.body) {
          blockResult = yield* this.evaluate(stmt);
          if (stmt.type === 'ReturnStatement') {
            break; // Break the block evaluation early
          }
        }
        this.currentEnv = prevEnv;
        return blockResult;
      case 'ReturnStatement':
        const retValue = node.argument ? yield* this.evaluate(node.argument) : undefined;
        return retValue;
      case 'IfStatement':
        const test = yield* this.evaluate(node.test);
        if (test) {
          return yield* this.evaluate(node.consequent);
        } else if (node.alternate) {
          return yield* this.evaluate(node.alternate);
        }
        return undefined;
      case 'MemberExpression': {
        if (node.object.type === 'Identifier') {
           if (node.object.name === 'console' && node.property.type === 'Identifier') {
              return `console.${node.property.name}`;
           }
           if (node.object.name === 'Promise' && node.property.type === 'Identifier') {
              return `Promise.${node.property.name}`;
           }
        }
        // Handle Promise.resolve().then
        if (node.object.type === 'CallExpression') {
           const innerCallee = yield* this.evaluate(node.object.callee);
           if (innerCallee === 'Promise.resolve' && node.property.type === 'Identifier' && node.property.name === 'then') {
              // we must also evaluate arguments of Promise.resolve() if needed, but we can ignore for now
              return 'Promise.resolve.then';
           }
        }
        
        // Actual Object Property Access
        const obj = yield* this.evaluate(node.object);
        const propName = node.computed 
            ? yield* this.evaluate(node.property) 
            : (node.property.type === 'Identifier' ? node.property.name : String(yield* this.evaluate(node.property)));
            
        if (obj === undefined || obj === null) {
            throw new TypeError(`Cannot read properties of ${obj} (reading '${propName}')`);
        }
        return obj[propName];
      }
      case 'ObjectExpression': {
        const obj: any = {};
        for (const prop of node.properties) {
          if (prop.type === 'ObjectProperty') {
             const key = prop.computed 
                 ? yield* this.evaluate(prop.key)
                 : (prop.key.type === 'Identifier' ? prop.key.name : (prop.key.type === 'StringLiteral' ? prop.key.value : String(yield* this.evaluate(prop.key))));
             const val = yield* this.evaluate(prop.value);
             obj[key] = val;
          } else {
             throw new Error(`Unsupported object property type: ${prop.type}`);
          }
        }
        return obj;
      }
      default:
        throw new Error(`Unsupported Feature: This syntax (${node.type}) is not yet supported by the simulator.`);
    }
  }

  private *evaluateBinaryExpression(node: t.BinaryExpression): Generator<any, any, any> {
    const left = yield* this.evaluate(node.left);
    const right = yield* this.evaluate(node.right);
    switch (node.operator) {
      case '+': return left + right;
      case '-': return left - right;
      case '*': return left * right;
      case '/': return left / right;
      case '===': return left === right;
      case '==': return left == right;
      case '!==': return left !== right;
      case '!=': return left != right;
      case '<': return left < right;
      case '>': return left > right;
      case '<=': return left <= right;
      case '>=': return left >= right;
      default:
        throw new Error(`Unsupported operator: ${node.operator}`);
    }
  }
  private *evaluateCallExpression(node: t.CallExpression): Generator<any, any, any> {
    // 1. Evaluate Callee
    const callee = yield* this.evaluate(node.callee);
    
    // 2. Evaluate Arguments
    const args: any[] = [];
    for (const arg of node.arguments) {
      args.push(yield* this.evaluate(arg));
    }

    // Special Case: console.log
    if (callee === 'console.log') {
       const formattedArgs = args.map(a => {
         if (a && typeof a === 'object') {
           if (a.type === 'function') return '[Function]';
           try {
             return JSON.stringify(a);
           } catch (e) {
             return '[Object]';
           }
         }
         return String(a);
       });
       this.ctx.onLog([formattedArgs.join(' ')]);
       return;
    }

    // Special Case: setTimeout
    if (node.callee.type === 'Identifier' && node.callee.name === 'setTimeout') {
       const callback = args[0];
       const delay = args[1] || 0;
       const timerId = `timer-${Date.now()}`;
       
       this.ctx.timerRegistry.register({
         id: timerId,
         type: 'setTimeout',
         delay,
         expiresAt: this.ctx.getVirtualTime() + delay,
         callbackNode: callback.node,
         callbackEnv: callback.env
       });
       
       return timerId;
    }

    // Special Case: Promise.resolve().then()
    if (callee === 'Promise.resolve.then') {
       const callback = args[0];
       const taskId = `microtask-${Date.now()}`;
       
       this.ctx.microtaskQueue.enqueue({
         id: taskId,
         name: 'Promise.then callback',
         callbackNode: callback.node,
         callbackEnv: callback.env,
         source: 'Microtask Queue'
       });
       
       return taskId;
    }

    if (callee && callee.type === 'function') {
      const fnNode = callee.node as t.FunctionDeclaration | t.ArrowFunctionExpression;
      const closureEnv = callee.env as Environment;
      
      const fnEnv = new Environment(closureEnv);
      
      // Map parameters
      fnNode.params.forEach((param, i) => {
        if (param.type === 'Identifier') {
          fnEnv.defineVariable(param.name, args[i]);
        }
      });

      const fnName = fnNode.type === 'FunctionDeclaration' && fnNode.id ? fnNode.id.name : 'anonymous';

      const MAX_STACK_DEPTH = 500;
      if (this.ctx.stack.getSnapshot().length >= MAX_STACK_DEPTH) {
         throw new Error(`Maximum call stack size exceeded (${MAX_STACK_DEPTH})`);
      }

      this.ctx.stack.push({
        id: `fn-${Date.now()}`,
        functionName: fnName,
        line: fnNode.loc?.start.line || 1,
        scope: fnEnv.getRecord(),
        args: args
      });

      this.ctx.onPushExecutionContext({
        id: `ec-${Date.now()}-${fnName}`,
        type: 'function',
        functionName: fnName,
        lexicalEnvironmentId: fnEnv.id,
        variableEnvironmentId: fnEnv.id,
        thisValue: 'window', // For now, simple this binding
        outerEnvironmentId: closureEnv.id,
        sourceLocation: fnNode.loc?.start
      });

      this.ctx.onStep(fnNode.loc || null);
      yield;

      const prevEnv = this.currentEnv;
      this.currentEnv = fnEnv;

      const result = yield* this.evaluate(fnNode.body);

      this.currentEnv = prevEnv;
      this.ctx.stack.pop();
      this.ctx.onPopExecutionContext();
      this.ctx.onStep(node.loc || null);
      yield;

      return result;
    }
  }

  public *evaluateCallback(fnNode: t.Node, env: Environment): Generator<any, any, any> {
    const prevEnv = this.currentEnv;
    const fnEnv = new Environment(env);
    this.currentEnv = fnEnv;

    let bodyNode: t.Node | undefined;
    let fnName = 'anonymous callback';

    if (fnNode.type === 'ArrowFunctionExpression' || fnNode.type === 'FunctionExpression' || fnNode.type === 'FunctionDeclaration') {
       bodyNode = fnNode.body;
       if (fnNode.type === 'FunctionDeclaration' && fnNode.id) {
          fnName = fnNode.id.name;
       }
    } else {
       bodyNode = fnNode; // just evaluate the node itself if it's not a function
    }

    this.ctx.stack.push({
      id: `fn-${Date.now()}`,
      functionName: fnName,
      line: fnNode.loc?.start.line || 1,
      scope: fnEnv.getRecord(),
      args: []
    });

    this.ctx.onPushExecutionContext({
      id: `ec-${Date.now()}-${fnName}`,
      type: 'function',
      functionName: fnName,
      lexicalEnvironmentId: fnEnv.id,
      variableEnvironmentId: fnEnv.id,
      thisValue: 'window',
      outerEnvironmentId: env.id,
      sourceLocation: fnNode.loc?.start
    });

    this.ctx.onStep(fnNode.loc || null);
    yield;

    const result = yield* this.evaluate(bodyNode);

    this.currentEnv = prevEnv;
    this.ctx.stack.pop();
    this.ctx.onPopExecutionContext();
    
    return result;
  }
}
