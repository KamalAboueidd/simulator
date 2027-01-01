import * as t from '@babel/types';
import { RuntimeEngine } from '../runtime/RuntimeEngine';

// A unique token to distinguish function returns from normal completion
export class ReturnValue {
  constructor(public value: any) {}
}

export class Evaluator {
  constructor(private engine: RuntimeEngine) {}

  public *evaluate(node: t.Node, envId: string): Generator<void, any, unknown> {
    if (!node) return undefined;

    // Report location if present
    if (node.loc) {
      this.engine.updateLocation({
        line: node.loc.start.line,
        column: node.loc.start.column,
        endLine: node.loc.end?.line,
        endColumn: node.loc.end?.column
      });
      yield;
    }

    switch (node.type) {
      case 'Program':
      case 'BlockStatement': {
        const body = (node as any).body;
        for (const stmt of body) {
          const result = yield* this.evaluate(stmt, envId);
          if (result instanceof ReturnValue) {
            return result;
          }
        }
        return undefined;
      }

      case 'VariableDeclaration': {
        const decls = (node as t.VariableDeclaration).declarations;
        const kind = (node as t.VariableDeclaration).kind;
        
        for (const decl of decls) {
          if (decl.id.type === 'Identifier') {
            const name = decl.id.name;
            let value = undefined;
            if (decl.init) {
              value = yield* this.evaluate(decl.init, envId);
            }
            this.engine.declareVariable(envId, name, value, kind);
            yield;
          }
        }
        return undefined;
      }

      case 'ExpressionStatement': {
        return yield* this.evaluate((node as t.ExpressionStatement).expression, envId);
      }

      case 'NumericLiteral':
      case 'StringLiteral':
      case 'BooleanLiteral': {
        return (node as any).value;
      }
      
      case 'NullLiteral': {
        return null;
      }

      case 'Identifier': {
        const name = (node as t.Identifier).name;
        if (name === 'undefined') return undefined;
        if (name === 'NaN') return NaN;
        if (name === 'Infinity') return Infinity;
        if (name === 'Promise' || name === 'Math' || name === 'JSON' || name === 'Array' || name === 'Object' || name === 'String' || name === 'Number' || name === 'Boolean') {
          return (globalThis as any)[name];
        }
        // lookup variable (throws ReferenceError if not declared)
        return this.engine.lookupVariable(envId, name);
      }

      case 'AssignmentExpression': {
        const assignNode = node as t.AssignmentExpression;
        if (assignNode.left.type === 'Identifier') {
          const name = assignNode.left.name;
          const rightValue = yield* this.evaluate(assignNode.right, envId);
          
          let finalValue = rightValue;
          if (assignNode.operator !== '=') {
            const leftValue = this.engine.lookupVariable(envId, name);
            switch (assignNode.operator) {
               case '+=': finalValue = leftValue + rightValue; break;
               case '-=': finalValue = leftValue - rightValue; break;
               case '*=': finalValue = leftValue * rightValue; break;
               case '/=': finalValue = leftValue / rightValue; break;
            }
          }
          
          this.engine.assignVariable(envId, name, finalValue);
          yield;
          return finalValue;
        } else if (assignNode.left.type === 'MemberExpression') {
           const obj = yield* this.evaluate(assignNode.left.object, envId);
           let propName = '';
           if (assignNode.left.computed) {
             propName = yield* this.evaluate(assignNode.left.property, envId);
           } else if (assignNode.left.property.type === 'Identifier') {
             propName = assignNode.left.property.name;
           }
           const rightValue = yield* this.evaluate(assignNode.right, envId);
           
           // If the object is tracked in our heap, update it!
           this.engine.updateHeapObjectProperty(obj, propName, rightValue);
           yield;
           return rightValue;
        }
        break;
      }

      case 'BinaryExpression': {
        const binNode = node as t.BinaryExpression;
        const left = yield* this.evaluate(binNode.left, envId);
        const right = yield* this.evaluate(binNode.right, envId);
        switch (binNode.operator) {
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
        }
        break;
      }

      case 'FunctionDeclaration': {
        const fnNode = node as t.FunctionDeclaration;
        const name = fnNode.id?.name || 'anonymous';
        // Create function object in heap
        const fnObj = this.engine.allocateHeapObject('function', {
           node: fnNode,
           closureEnvId: envId // capture current environment
        });
        // declare in current scope
        this.engine.declareVariable(envId, name, fnObj, 'var');
        yield;
        return undefined;
      }

      case 'ArrowFunctionExpression':
      case 'FunctionExpression': {
        const fnNode = node as t.FunctionExpression | t.ArrowFunctionExpression;
        const fnObj = this.engine.allocateHeapObject('function', {
           node: fnNode,
           closureEnvId: envId
        });
        yield;
        return fnObj;
      }

      case 'CallExpression': {
        const callNode = node as t.CallExpression;
        
        let calleeObj = undefined;
        let thisBinding = undefined;

        // Member Expression Call (e.g. console.log)
        if (callNode.callee.type === 'MemberExpression') {
           const obj = yield* this.evaluate(callNode.callee.object, envId);
           let propName = '';
           if (callNode.callee.computed) {
             propName = yield* this.evaluate(callNode.callee.property, envId);
           } else if (callNode.callee.property.type === 'Identifier') {
             propName = callNode.callee.property.name;
           }
           
           if (obj && typeof obj === 'object') {
             calleeObj = obj[propName];
             thisBinding = obj;
           }

           // Hardcode console.log interception for the simulation
           if (callNode.callee.object.type === 'Identifier' && callNode.callee.object.name === 'console') {
              const args: any[] = [];
              for (const arg of callNode.arguments) {
                 args.push(yield* this.evaluate(arg, envId));
              }
              if (propName === 'log') this.engine.log(args);
              else if (propName === 'error') this.engine.error(args);
              else if (propName === 'warn') this.engine.warn(args);
              else if (propName === 'info') this.engine.info(args);
              else throw new TypeError(`console.${propName} is not a function`);
              yield;
              return undefined;
           }

           if (callNode.callee.object.type === 'Identifier' && callNode.callee.object.name === 'Promise') {
              if (propName === 'resolve') {
                 const value = callNode.arguments.length > 0 ? yield* this.evaluate(callNode.arguments[0], envId) : undefined;
                 const promise = this.engine.createPromise();
                 this.engine.resolvePromise(promise, value);
                 yield;
                 return promise;
              }
              if (propName === 'reject') {
                 const reason = callNode.arguments.length > 0 ? yield* this.evaluate(callNode.arguments[0], envId) : undefined;
                 const promise = this.engine.createPromise();
                 this.engine.rejectPromise(promise, reason);
                 yield;
                 return promise;
              }
           }

           // If it's a simulated promise method (e.g., .then, .catch)
           if (obj && obj.__isEnginePromise) {
              if (propName === 'then') {
                 const onFulfilled = callNode.arguments.length > 0 ? yield* this.evaluate(callNode.arguments[0], envId) : undefined;
                 const onRejected = callNode.arguments.length > 1 ? yield* this.evaluate(callNode.arguments[1], envId) : undefined;
                 yield;
                 return this.engine.thenPromise(obj, onFulfilled, onRejected);
              }
              if (propName === 'catch') {
                 const onRejected = callNode.arguments.length > 0 ? yield* this.evaluate(callNode.arguments[0], envId) : undefined;
                 yield;
                 return this.engine.thenPromise(obj, undefined, onRejected);
              }
              if (propName === 'finally') {
                 const onFinally = callNode.arguments.length > 0 ? yield* this.evaluate(callNode.arguments[0], envId) : undefined;
                 yield;
                 return this.engine.thenPromise(obj, onFinally, onFinally);
              }
           }
        }

        if (callNode.callee.type === 'Identifier') {
           if (callNode.callee.name === 'fetch') {
              throw new Error('fetch() is not supported in this offline simulator');
           }
           if (callNode.callee.name === 'setTimeout') {
              const callbackObj = yield* this.evaluate(callNode.arguments[0], envId);
              const delayObj = callNode.arguments.length > 1 ? yield* this.evaluate(callNode.arguments[1], envId) : 0;
              const delay = typeof delayObj === 'number' ? delayObj : 0;
              const timerId = this.engine.registerTimer(delay, callbackObj);
              yield;
              return timerId;
           }
           if (callNode.callee.name === 'clearTimeout') {
              const timerIdObj = yield* this.evaluate(callNode.arguments[0], envId);
              if (typeof timerIdObj === 'number') {
                 this.engine.clearTimer(timerIdObj);
              }
              yield;
              return undefined;
           }
           if (callNode.callee.name === 'setInterval') {
              const callbackObj = yield* this.evaluate(callNode.arguments[0], envId);
              const delayObj = callNode.arguments.length > 1 ? yield* this.evaluate(callNode.arguments[1], envId) : 0;
              const delay = typeof delayObj === 'number' ? delayObj : 0;
              const timerId = this.engine.registerInterval(delay, callbackObj);
              yield;
              return timerId;
           }
           if (callNode.callee.name === 'clearInterval') {
              const timerIdObj = yield* this.evaluate(callNode.arguments[0], envId);
              if (typeof timerIdObj === 'number') {
                 this.engine.clearInterval(timerIdObj);
              }
              yield;
              return undefined;
           }
           if (callNode.callee.name === 'queueMicrotask') {
              const callbackObj = yield* this.evaluate(callNode.arguments[0], envId);
              this.engine.enqueueMicrotask(callbackObj, 'queueMicrotask');
              yield;
              return undefined;
           }
           if (callNode.callee.name === 'structuredClone') {
              const arg = yield* this.evaluate(callNode.arguments[0], envId);
              
              const deepClone = (val: any): any => {
                if (val && typeof val === 'object' && val.__isEngineObject) {
                  if (val.__isEngineFunction) {
                    throw new Error("DataCloneError: function cannot be cloned");
                  }
                  const type = Array.isArray(val.data) ? 'array' : 'object';
                  const newData: any = type === 'array' ? [] : {};
                  
                  // Clone properties
                  if (type === 'array') {
                    for (let i = 0; i < val.data.length; i++) {
                      newData[i] = deepClone(val.data[i]);
                    }
                  } else {
                    for (const key in val.data) {
                      newData[key] = deepClone(val.data[key]);
                    }
                  }
                  
                  // Allocate new heap object
                  return this.engine.allocateHeapObject(type, newData);
                }
                // Primitive or native object
                if (val && typeof val === 'object') {
                  try {
                    return JSON.parse(JSON.stringify(val));
                  } catch (e) {
                    return val;
                  }
                }
                return val;
              };
              
              const clone = deepClone(arg);
              yield;
              return clone;
           }
        }
        
        if (calleeObj === undefined) {
           calleeObj = yield* this.evaluate(callNode.callee, envId);
        }

        const args: any[] = [];
        for (const arg of callNode.arguments) {
          args.push(yield* this.evaluate(arg, envId));
        }

        // If it's a simulated AST function
        if (calleeObj && typeof calleeObj === 'object' && calleeObj.__isEngineFunction) {
           const fnData = calleeObj.data;
           const fnNode = fnData.node;
           const closureEnvId = fnData.closureEnvId;
           
           const functionName = fnNode.id?.name || 'anonymous';
           
           // Create new Lexical Environment
           const newEnvId = this.engine.createEnvironment(closureEnvId);
           
           // Map arguments
           fnNode.params.forEach((param: any, index: number) => {
             if (param.type === 'Identifier') {
               this.engine.declareVariable(newEnvId, param.name, args[index], 'var');
             }
           });

           // Push Execution Context & Call Stack
           const contextId = this.engine.pushExecutionContext(functionName, newEnvId, newEnvId, thisBinding, fnNode.loc);
           yield;

           // Execute body
           let result = undefined;
           if (fnNode.body.type === 'BlockStatement') {
             const execResult = yield* this.evaluate(fnNode.body, newEnvId);
             if (execResult instanceof ReturnValue) {
               result = execResult.value;
             }
           } else {
             // Arrow function expression body
             result = yield* this.evaluate(fnNode.body, newEnvId);
           }

           // Pop Execution Context & Call Stack
           this.engine.popExecutionContext();
           yield;

           return result;
        } else if (typeof calleeObj === 'function') {
           // Native function fallback (e.g. setTimeout mocked)
           return calleeObj.apply(thisBinding, args);
        }

        throw new Error(`TypeError: callee is not a function`);
      }

      case 'ReturnStatement': {
        const retNode = node as t.ReturnStatement;
        let value = undefined;
        if (retNode.argument) {
           value = yield* this.evaluate(retNode.argument, envId);
        }
        return new ReturnValue(value);
      }

      case 'ObjectExpression': {
        const objNode = node as t.ObjectExpression;
        const resultObj: any = {};
        for (const prop of objNode.properties) {
          if (prop.type === 'ObjectProperty') {
            let key = '';
            if (prop.computed) {
               key = yield* this.evaluate(prop.key, envId);
            } else if (prop.key.type === 'Identifier') {
               key = prop.key.name;
            } else if (prop.key.type === 'StringLiteral') {
               key = prop.key.value;
            }
            const value = yield* this.evaluate(prop.value as t.Expression, envId);
            resultObj[key] = value;
          }
        }
        const heapObj = this.engine.allocateHeapObject('object', resultObj);
        yield;
        return heapObj;
      }

      case 'ArrayExpression': {
        const arrNode = node as t.ArrayExpression;
        const resultArr: any[] = [];
        for (const element of arrNode.elements) {
          if (element) {
             resultArr.push(yield* this.evaluate(element, envId));
          }
        }
        const heapObj = this.engine.allocateHeapObject('array', resultArr);
        yield;
        return heapObj;
      }

      case 'MemberExpression': {
        const memberNode = node as t.MemberExpression;
        const obj = yield* this.evaluate(memberNode.object, envId);
        let propName = '';
        if (memberNode.computed) {
           propName = yield* this.evaluate(memberNode.property, envId);
        } else if (memberNode.property.type === 'Identifier') {
           propName = memberNode.property.name;
        }
        if (obj === undefined || obj === null) {
           throw new Error(`TypeError: Cannot read properties of ${obj} (reading '${propName}')`);
        }
        
        // Handle simulated promises
        if (obj && obj.__isEnginePromise) {
           return { __isEnginePromiseMethod: true, promise: obj, method: propName };
        }

        // Handle mocked objects or native wrappers
        if (obj && obj.__isEngineObject) {
           return obj.data[propName];
        }
        return obj[propName];
      }

      case 'IfStatement': {
        const ifNode = node as t.IfStatement;
        const testResult = yield* this.evaluate(ifNode.test, envId);
        if (testResult) {
           return yield* this.evaluate(ifNode.consequent, envId);
        } else if (ifNode.alternate) {
           return yield* this.evaluate(ifNode.alternate, envId);
        }
        return undefined;
      }
      
      default:
        console.warn(`[Evaluator] Unhandled AST node type: ${node.type}`);
    }
  }
}
