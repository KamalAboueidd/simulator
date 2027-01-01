import { 
  RuntimeState, 
  RuntimeEvent, 
  RuntimeSnapshot, 
  StackFrame, 
  HeapObject, 
  ExecutionContext, 
  Environment, 
  Microtask, 
  Task, 
  WebAPI, 
  ConsoleEntry, 
  EventLoopState, 
  SourceLocation, 
  RuntimeEventAction 
} from '../../types/engine';
import { createMocks } from './mocks';

export class RuntimeEngine {
  private callStack: StackFrame[] = [];
  private heap: HeapObject[] = [];
  private executionContexts: ExecutionContext[] = [];
  private environments: Environment[] = [];
  private microtaskQueue: Microtask[] = [];
  private taskQueue: Task[] = [];
  private webAPIs: WebAPI[] = [];
  private consoleOutput: ConsoleEntry[] = [];
  
  private virtualTime: number = 0;
  private eventLoopState: EventLoopState = 'IDLE';
  private currentSourceLocation: SourceLocation | null = null;
  private isFinished: boolean = false;
  private errorState: string | null = null;
  
  private MAX_STEPS = 10000;
  private stepCount = 0;

  constructor(private emitUpdate: (event: RuntimeEvent, snapshot: RuntimeState) => void) {}

  public getMockGlobals() {
    return createMocks(this);
  }

  private emitSnapshot(eventType: RuntimeEventAction) {
    if (this.stepCount++ > this.MAX_STEPS) {
      throw new Error(`Infinite loop detected! Exceeded ${this.MAX_STEPS} steps.`);
    }

    const snapshot: RuntimeState = {
      callStack: JSON.parse(JSON.stringify(this.callStack)),
      heap: JSON.parse(JSON.stringify(this.heap)),
      executionContexts: JSON.parse(JSON.stringify(this.executionContexts)),
      environments: JSON.parse(JSON.stringify(this.environments)),
      microtaskQueue: JSON.parse(JSON.stringify(this.microtaskQueue)),
      taskQueue: JSON.parse(JSON.stringify(this.taskQueue)),
      webAPIs: JSON.parse(JSON.stringify(this.webAPIs)),
      consoleOutput: JSON.parse(JSON.stringify(this.consoleOutput)),
      virtualTime: this.virtualTime,
      eventLoopState: this.eventLoopState,
      currentSourceLocation: this.currentSourceLocation ? { ...this.currentSourceLocation } : null,
      status: this.errorState ? 'error' : (this.isFinished ? 'completed' : 'running')
    };

    const event: RuntimeEvent = {
      id: `evt-${Date.now()}-${Math.random().toString(36).substr(2,5)}`,
      type: eventType,
      virtualTime: this.virtualTime,
      sourceLocation: this.currentSourceLocation ? { ...this.currentSourceLocation } : undefined
    };

    this.emitUpdate(event, snapshot);
  }

  public updateLocation(loc: SourceLocation) {
    if (loc) {
      this.currentSourceLocation = { ...loc };
      this.virtualTime += 1;
      this.emitSnapshot('STEP');
    }
  }

  // --- Environments & Variables ---

  public createEnvironment(outerEnvironmentId: string | null = null): string {
    const id = `env-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`;
    this.environments.push({
      id,
      variables: {},
      outerEnvironmentId
    });
    return id;
  }

  public declareVariable(envId: string, name: string, value: any, kind: string = 'var') {
    const env = this.environments.find(e => e.id === envId);
    if (env) {
      env.variables[name] = value;
      this.virtualTime += 1;
      this.emitSnapshot('VARIABLE_DECLARED');
    }
  }

  public assignVariable(envId: string, name: string, value: any) {
    let currentEnvId: string | null = envId;
    while (currentEnvId) {
      const env = this.environments.find(e => e.id === currentEnvId);
      if (env) {
        if (name in env.variables) {
          env.variables[name] = value;
          this.virtualTime += 1;
          this.emitSnapshot('VARIABLE_UPDATED');
          return;
        }
        currentEnvId = env.outerEnvironmentId;
      } else {
        break;
      }
    }
    // If not found, assign to global (simplistic)
    if (this.environments.length > 0) {
      this.environments[0].variables[name] = value;
      this.virtualTime += 1;
      this.emitSnapshot('VARIABLE_UPDATED');
    }
  }

  public lookupVariable(envId: string, name: string): any {
    let currentEnvId: string | null = envId;
    while (currentEnvId) {
      const env = this.environments.find(e => e.id === currentEnvId);
      if (env) {
        if (name in env.variables) {
          return env.variables[name];
        }
        currentEnvId = env.outerEnvironmentId;
      } else {
        break;
      }
    }
    throw new ReferenceError(`${name} is not defined`);
  }

  // --- Execution Contexts & Call Stack ---

  public pushExecutionContext(functionName: string, lexicalEnvironmentId: string, variableEnvironmentId: string, thisValue: any, loc?: any): string {
    const contextId = `ctx-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`;
    
    // 1. Create Execution Context
    const context: ExecutionContext = {
      id: contextId,
      type: functionName === 'Global' ? 'global' : 'function',
      functionName,
      lexicalEnvironmentId,
      variableEnvironmentId,
      thisValue,
      outerEnvironmentId: this.environments.find(e => e.id === lexicalEnvironmentId)?.outerEnvironmentId || null,
      sourceLocation: loc ? { line: loc.start?.line || 1, column: loc.start?.column || 0 } : undefined
    };
    this.executionContexts.push(context);
    this.virtualTime += 1;
    this.emitSnapshot('EXECUTION_CONTEXT_CREATED');

    // 2. Push Call Stack Frame
    this.callStack.push({
      id: `frame-${contextId}`,
      functionName,
      line: loc?.start?.line || 1,
      scope: this.environments.find(e => e.id === lexicalEnvironmentId)?.variables || {},
      args: []
    });
    this.virtualTime += 1;
    this.emitSnapshot('CALL_STACK_PUSH');

    return contextId;
  }

  public popExecutionContext() {
    this.callStack.pop();
    this.virtualTime += 1;
    this.emitSnapshot('CALL_STACK_POP');

    this.executionContexts.pop();
    this.virtualTime += 1;
    this.emitSnapshot('EXECUTION_CONTEXT_DESTROYED');
  }

  // --- Heap Allocation ---

  public allocateHeapObject(type: string, data: any): any {
    const id = `heap-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`;
    const address = `0x${Math.floor(Math.random() * 0xFFFFFF).toString(16).padStart(6, '0')}`;
    
    this.heap.push({
      id,
      address,
      type,
      value: type === 'function' ? '[Function]' : JSON.parse(JSON.stringify(data, (k,v) => typeof v === 'function' ? '[Function]' : v)),
      size: 8
    });

    this.virtualTime += 1;
    this.emitSnapshot('HEAP_ALLOCATE');

    // Return a mocked pointer representation
    return {
       __isEngineObject: true,
       __isEngineFunction: type === 'function',
       id,
       address,
       data
    };
  }

  public updateHeapObjectProperty(obj: any, propName: string, value: any) {
    if (obj && obj.__isEngineObject) {
      obj.data[propName] = value;
      const heapItem = this.heap.find(h => h.id === obj.id);
      if (heapItem) {
        heapItem.value = JSON.parse(JSON.stringify(obj.data, (k,v) => typeof v === 'function' ? '[Function]' : v));
        this.virtualTime += 1;
        this.emitSnapshot('HEAP_UPDATE');
      }
    }
  }

  // --- API for Mocks ---

  private formatConsoleArg(a: any): any {
    if (a === null) return 'null';
    if (a === undefined) return 'undefined';
    if (typeof a === 'string') return a;
    if (typeof a === 'number' || typeof a === 'boolean') return a;
    if (typeof a === 'object') {
      if (a.__isEngineFunction) {
        return `[Function: ${a.data?.node?.id?.name || 'anonymous'}]`;
      }
      if (a.__isEngineObject) {
        const isArray = Array.isArray(a.data);
        if (isArray) {
          return `[ ${a.data.map((item: any) => this.formatConsoleArg(item)).join(', ')} ]`;
        } else {
          const entries = Object.entries(a.data).map(([k, v]) => `${k}: ${this.formatConsoleArg(v)}`);
          return `{ ${entries.join(', ')} }`;
        }
      }
      // Provide a fallback for native objects
      try {
        return JSON.stringify(a);
      } catch (e) {
        return String(a);
      }
    }
    return String(a);
  }

  public log(args: any[]) {
    this.consoleOutput.push({
      id: `log-${Date.now()}-${Math.random()}`,
      method: 'log',
      values: args.map(a => this.formatConsoleArg(a)),
      virtualTime: this.virtualTime,
      sourceLocation: this.currentSourceLocation ? { ...this.currentSourceLocation } : undefined
    });
    this.emitSnapshot('CONSOLE_OUTPUT');
  }

  public error(args: any[]) {
    this.consoleOutput.push({
      id: `err-${Date.now()}-${Math.random()}`,
      method: 'error',
      values: args.map(a => this.formatConsoleArg(a)),
      virtualTime: this.virtualTime,
      sourceLocation: this.currentSourceLocation ? { ...this.currentSourceLocation } : undefined
    });
    this.emitSnapshot('CONSOLE_OUTPUT');
  }

  public warn(args: any[]) {
    this.consoleOutput.push({
      id: `warn-${Date.now()}-${Math.random()}`,
      method: 'warn',
      values: args.map(a => this.formatConsoleArg(a)),
      virtualTime: this.virtualTime,
      sourceLocation: this.currentSourceLocation ? { ...this.currentSourceLocation } : undefined
    });
    this.emitSnapshot('CONSOLE_OUTPUT');
  }

  public info(args: any[]) {
    this.consoleOutput.push({
      id: `info-${Date.now()}-${Math.random()}`,
      method: 'info',
      values: args.map(a => this.formatConsoleArg(a)),
      virtualTime: this.virtualTime,
      sourceLocation: this.currentSourceLocation ? { ...this.currentSourceLocation } : undefined
    });
    this.emitSnapshot('CONSOLE_OUTPUT');
  }

  public registerTimer(delay: number, callback: Function): number {
    const expiresAt = this.virtualTime + delay;
    const id = Date.now() + Math.floor(Math.random() * 1000);
    
    this.webAPIs.push({
      id: String(id),
      type: 'setTimeout',
      delay,
      expiresAt,
      callbackNode: callback
    });
    
    this.emitSnapshot('WEB_API_REGISTERED');
    return id;
  }

  public clearTimer(id: number) {
    this.webAPIs = this.webAPIs.filter(t => t.id !== String(id));
  }

  // --- Promise / Microtask API ---

  public createPromise(): any {
    const promise = {
      __isEnginePromise: true,
      state: 'PENDING',
      value: undefined,
      onFulfilled: [] as { cb: any, nextPromise: any }[],
      onRejected: [] as { cb: any, nextPromise: any }[],
    };
    return promise;
  }

  public resolvePromise(promise: any, value: any) {
    if (promise.state !== 'PENDING') return;
    
    // If resolving with another promise, we need to wait for it.
    if (value && value.__isEnginePromise) {
       if (value.state === 'FULFILLED') {
           this.resolvePromise(promise, value.value);
       } else if (value.state === 'REJECTED') {
           this.rejectPromise(promise, value.value);
       } else {
           value.onFulfilled.push({ cb: null, nextPromise: promise });
           value.onRejected.push({ cb: null, nextPromise: promise }); // Note: onRejected also rejects nextPromise via rejectPromise logic
       }
       return;
    }

    promise.state = 'FULFILLED';
    promise.value = value;
    promise.onFulfilled.forEach(({ cb, nextPromise }: any) => {
      if (cb) {
          this.enqueueMicrotask(cb, 'Promise.then callback', [value], nextPromise);
      } else {
          this.resolvePromise(nextPromise, value);
      }
    });
    promise.onFulfilled = [];
    promise.onRejected = [];
  }

  public rejectPromise(promise: any, reason: any) {
    if (promise.state !== 'PENDING') return;
    promise.state = 'REJECTED';
    promise.value = reason;
    promise.onRejected.forEach(({ cb, nextPromise }: any) => {
      if (cb) {
          this.enqueueMicrotask(cb, 'Promise.catch callback', [reason], nextPromise);
      } else {
          this.rejectPromise(nextPromise, reason);
      }
    });
    promise.onFulfilled = [];
    promise.onRejected = [];
  }

  public thenPromise(promise: any, onFulfilled: any, onRejected: any): any {
    const nextPromise = this.createPromise();
    if (promise.state === 'FULFILLED') {
       if (onFulfilled) {
          this.enqueueMicrotask(onFulfilled, 'Promise.then callback', [promise.value], nextPromise);
       } else {
          this.resolvePromise(nextPromise, promise.value);
       }
    } else if (promise.state === 'REJECTED') {
       if (onRejected) {
          this.enqueueMicrotask(onRejected, 'Promise.catch callback', [promise.value], nextPromise);
       } else {
          this.rejectPromise(nextPromise, promise.value);
       }
    } else {
       promise.onFulfilled.push({ cb: onFulfilled, nextPromise });
       promise.onRejected.push({ cb: onRejected, nextPromise });
    }
    return nextPromise;
  }

  public registerInterval(delay: number, callback: any): number {
    const expiresAt = this.virtualTime + delay;
    const id = Date.now() + Math.floor(Math.random() * 1000);
    
    this.webAPIs.push({
      id: String(id),
      type: 'setInterval',
      delay,
      expiresAt,
      callbackNode: callback
    });
    
    this.emitSnapshot('WEB_API_REGISTERED');
    return id;
  }

  public clearInterval(id: number) {
    this.webAPIs = this.webAPIs.filter(t => t.id !== String(id));
  }

  public enqueueMicrotask(callback: any, name: string = 'Promise callback', args?: any[], promiseToResolve?: any) {
    this.microtaskQueue.push({
      id: `micro-${Date.now()}-${Math.random()}`,
      name,
      callbackNode: callback,
      args,
      promiseToResolve
    });
    this.emitSnapshot('MICROTASK_ENQUEUED');
  }

  public enqueueTask(callback: any, name: string, args?: any[]) {
    this.taskQueue.push({
      id: `macro-${Date.now()}-${Math.random()}`,
      name,
      callbackNode: callback,
      args
    });
    this.emitSnapshot('TASK_ENQUEUED');
  }

  // --- Event Loop Driver ---

  public hasPendingTasks(): boolean {
    return this.microtaskQueue.length > 0 || this.taskQueue.length > 0 || this.webAPIs.length > 0;
  }

  public getNextTask(): Microtask | Task | null {
    this.eventLoopState = 'CHECKING_MICROTASKS';
    this.virtualTime += 1;
    this.emitSnapshot('EVENT_LOOP_CHECK');

    // 1. Process Microtasks first
    if (this.microtaskQueue.length > 0) {
      this.eventLoopState = 'PICKING_MICROTASK';
      this.virtualTime += 1;
      this.emitSnapshot('EVENT_LOOP_PICK_MICROTASK');

      const task = this.microtaskQueue.shift()!;
      this.eventLoopState = 'EXECUTING_MICROTASK';
      this.virtualTime += 1;
      this.emitSnapshot('MICROTASK_STARTED');
      return { ...task, isMicrotask: true } as any;
    }

    this.eventLoopState = 'CHECKING_TASKS';
    this.virtualTime += 1;
    this.emitSnapshot('EVENT_LOOP_CHECK');

    // 2. Check Timers if no macrotasks
    if (this.taskQueue.length === 0 && this.webAPIs.length > 0) {
      const nextTime = Math.min(...this.webAPIs.map(t => t.expiresAt || 0));
      if (nextTime > this.virtualTime) {
        this.virtualTime = nextTime;
      }
    }

    // Move expired timers to Macrotask queue
    const expiredTimers = this.webAPIs.filter(t => (t.expiresAt || 0) <= this.virtualTime);
    this.webAPIs = this.webAPIs.filter(t => (t.expiresAt || 0) > this.virtualTime);
    
    expiredTimers.forEach(timer => {
      this.taskQueue.push({
        id: `macro-${timer.id}`,
        name: timer.type === 'setInterval' ? `setInterval callback` : `setTimeout callback`,
        callbackNode: timer.callbackNode
      });
      this.emitSnapshot('WEB_API_COMPLETED');
      this.virtualTime += 1;
      this.emitSnapshot('TASK_ENQUEUED');

      if (timer.type === 'setInterval') {
        // Re-queue the interval
        this.webAPIs.push({
          ...timer,
          expiresAt: this.virtualTime + (timer.delay || 0)
        });
        this.emitSnapshot('WEB_API_REGISTERED');
      }
    });

    // 3. Process ONE Macrotask
    if (this.taskQueue.length > 0) {
      this.eventLoopState = 'PICKING_TASK';
      this.virtualTime += 1;
      this.emitSnapshot('EVENT_LOOP_PICK_TASK');

      const task = this.taskQueue.shift()!;
      this.eventLoopState = 'EXECUTING_MACROTASK';
      this.virtualTime += 1;
      this.emitSnapshot('TASK_STARTED');
      return { ...task, isMicrotask: false } as any;
    }

    this.eventLoopState = 'IDLE';
    this.emitSnapshot('EVENT_LOOP_CHECK');
    return null;
  }

  public completeTask(isMicrotask: boolean) {
    this.eventLoopState = 'IDLE';
    this.emitSnapshot(isMicrotask ? 'MICROTASK_COMPLETED' : 'TASK_COMPLETED');
  }

  public finish() {
    this.isFinished = true;
    this.eventLoopState = 'COMPLETED';
    this.emitSnapshot('COMPLETE');
  }
}
