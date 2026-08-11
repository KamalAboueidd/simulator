import { parse } from '@babel/parser';
import * as t from '@babel/types';
import { MemoryHeap } from './heap/MemoryHeap';
import { CallStack } from './stack/CallStack';
import { TaskQueue, MicrotaskQueue } from './event-loop/TaskQueue';
import { TimerRegistry } from './web-apis/TimerRegistry';
import { Environment } from './runtime/Environment';
import { ASTEvaluator } from './evaluator';
import { EngineState, WebWorkerEvent, SourceLocation, ExecutionContext } from '../types/engine';

export class SimulationEngine {
  private heap: MemoryHeap;
  private stack: CallStack;
  private taskQueue: TaskQueue;
  private microtaskQueue: MicrotaskQueue;
  private timerRegistry: TimerRegistry;
  private globalEnv: Environment;
  private ast: t.File | null = null;
  private evaluator: ASTEvaluator | null = null;
  private generator: Generator<any, any, any> | null = null;
  
  private logs: string[] = [];
  private currentLoc: import('../types/engine').SourceLocation | null = null;
  public status: 'idle' | 'running' | 'paused' | 'error' | 'completed' = 'idle';
  private virtualTime: number = 0;
  
  private executionContexts: ExecutionContext[] = [];

  constructor(private emit: (event: WebWorkerEvent) => void) {
    this.heap = new MemoryHeap();
    this.stack = new CallStack();
    this.taskQueue = new TaskQueue();
    this.microtaskQueue = new MicrotaskQueue();
    this.timerRegistry = new TimerRegistry();
    this.globalEnv = new Environment();

    // Push initial global Execution Context
    this.executionContexts.push({
       id: `ec-${Date.now()}-global`,
       type: 'global',
       functionName: 'Global',
       lexicalEnvironmentId: this.globalEnv.id,
       variableEnvironmentId: this.globalEnv.id,
       thisValue: 'window',
       outerEnvironmentId: null,
    });

    // Push initial global frame
    this.stack.push({
      id: 'global',
      functionName: 'Global Execution Context',
      line: 1,
      scope: this.globalEnv.getRecord(),
      args: []
    });
  }

  public init(code: string) {
    // Reset all state for a fresh run
    this.heap = new MemoryHeap();
    this.stack = new CallStack();
    this.taskQueue = new TaskQueue();
    this.microtaskQueue = new MicrotaskQueue();
    this.timerRegistry = new TimerRegistry();
    this.globalEnv = new Environment();
    this.executionContexts = [];
    this.logs = [];
    this.currentStep = 0;
    this.virtualTime = 0;
    this.currentLoc = null;

    // Push initial global Execution Context
    this.executionContexts.push({
       id: `ec-${Date.now()}-global`,
       type: 'global',
       functionName: 'Global',
       lexicalEnvironmentId: this.globalEnv.id,
       variableEnvironmentId: this.globalEnv.id,
       thisValue: 'window',
       outerEnvironmentId: null,
    });

    // Push initial global frame
    this.stack.push({
      id: 'global',
      functionName: 'Global Execution Context',
      line: 1,
      scope: this.globalEnv.getRecord(),
      args: []
    });

    try {
      this.ast = parse(code, {
        sourceType: 'module',
        plugins: []
      });

      this.evaluator = new ASTEvaluator({
        heap: this.heap,
        stack: this.stack,
        taskQueue: this.taskQueue,
        microtaskQueue: this.microtaskQueue,
        timerRegistry: this.timerRegistry,
        getVirtualTime: () => this.virtualTime,
        onStep: (loc: t.SourceLocation | null) => {
          if (loc) {
            this.currentLoc = {
              line: loc.start.line,
              column: loc.start.column,
              endLine: loc.end?.line,
              endColumn: loc.end?.column
            };
          } else {
            this.currentLoc = null;
          }
          this.emitStateUpdate('STEP', null, this.currentLoc);
        },
        onLog: (logs) => {
          this.logs.push(...logs);
          this.emitStateUpdate('CONSOLE_OUTPUT', { logs });
        },
        onPushExecutionContext: (ec) => {
          this.executionContexts.push(ec);
          this.emitStateUpdate('EXECUTION_CONTEXT_CREATED', { ec });
        },
        onPopExecutionContext: () => {
          const ec = this.executionContexts.pop();
          this.emitStateUpdate('EXECUTION_CONTEXT_DESTROYED', { ec });
        }
      }, this.globalEnv);

      this.generator = this.evaluator.evaluate(this.ast);
      this.status = 'paused';
      this.virtualTime = 0;
      
      this.emit({ type: 'INIT_SUCCESS', timestamp: Date.now() });
      this.emitStateUpdate('INIT');
      
    } catch (e: any) {
      this.status = 'error';
      this.emit({ type: 'ERROR', error: e.message, timestamp: Date.now() });
    }
  }

  private MAX_STEPS = 10000;
  private currentStep = 0;

  public step(): boolean {
    if (this.status !== 'running' && this.status !== 'idle' && this.status !== 'paused') return false;
    
    this.currentStep++;
    if (this.currentStep > this.MAX_STEPS) {
      this.status = 'error';
      this.emitStateUpdate('RUNTIME_ERROR', { 
        errorType: 'SimulationLimitReached', 
        message: `Maximum simulation steps (${this.MAX_STEPS}) reached. Terminating to prevent infinite loop.` 
      });
      return false;
    }

    try {
      // 1. Process current generator (Main Stack or current Task)
      if (this.generator) {
        const result = this.generator.next();
        if (!result.done) {
          // If the generator didn't yield a "PAUSE_TIME" command, we assume a tiny time increment.
          this.virtualTime += 1; // 1ms per step
          this.checkTimers();
          return true; // Still executing current task
        }
        // Current task finished
        this.generator = null;
      }

      // 2. Event Loop: Process Microtasks
      if (!this.microtaskQueue.isEmpty()) {
        const microtask = this.microtaskQueue.dequeue();
        if (microtask) {
          if (microtask.callbackNode && this.evaluator) {
             this.generator = this.evaluator.evaluateCallback(microtask.callbackNode, microtask.callbackEnv!);
          }
          this.virtualTime += 1;
          this.checkTimers();
          this.emitStateUpdate('MICROTASK_STARTED', { task: microtask });
          return true;
        }
      }

      // 3. Event Loop: Process Macrotasks
      if (!this.taskQueue.isEmpty()) {
        const macrotask = this.taskQueue.dequeue();
        if (macrotask) {
          if (macrotask.callbackNode && this.evaluator) {
             this.generator = this.evaluator.evaluateCallback(macrotask.callbackNode, macrotask.callbackEnv!);
          }
          this.virtualTime += 1;
          this.checkTimers();
          this.emitStateUpdate('TASK_STARTED', { task: macrotask });
          return true;
        }
      }

      // 4. Idle: Advance virtual time to the next timer if one exists
      const nextTimerTime = this.timerRegistry.getNextExpirationTime();
      if (nextTimerTime !== null && nextTimerTime > this.virtualTime) {
         this.virtualTime = nextTimerTime;
         this.checkTimers();
         this.emitStateUpdate('EVENT_LOOP_CHECK');
         return true; // We jumped time, so we "stepped"
      }

      // 5. Nothing left to execute and no pending timers
      this.status = 'completed';
      this.emit({ type: 'COMPLETE', timestamp: Date.now() });
      return false;

    } catch (e: any) {
      this.status = 'error';
      this.emitStateUpdate('RUNTIME_ERROR', {
        errorType: e.name || 'Error',
        message: e.message || String(e)
      });
      return false;
    }
  }

  private checkTimers() {
     const expiredTimers = this.timerRegistry.getExpired(this.virtualTime);
     for (const timer of expiredTimers) {
        this.taskQueue.enqueue({
           id: `macrotask-${timer.id}`,
           name: `setTimeout callback (${timer.delay}ms)`,
           callbackNode: timer.callbackNode,
           callbackEnv: timer.callbackEnv,
           source: 'Web API: setTimeout'
        });
     }
  }

  public run() {
    this.status = 'running';
    while (this.step()) {
      // Loop until done or error
    }
  }

  private emitStateUpdate(eventType: import('@/types/engine').RuntimeEventAction, metadata?: any, loc?: import('@/types/engine').SourceLocation | null) {
    const state: EngineState = {
      code: this.ast ? '' : '', // Code is kept in frontend
      callStack: this.stack.getSnapshot(),
      memoryHeap: this.heap.getSnapshot(),
      executionContexts: [...this.executionContexts],
      macrotaskQueue: this.taskQueue.getSnapshot(),
      microtaskQueue: this.microtaskQueue.getSnapshot(),
      webAPIs: this.timerRegistry.getSnapshot(),
      virtualTime: this.virtualTime,
      currentLoc: loc || this.currentLoc,
      isRunning: this.status === 'running' || this.status === 'paused',
      status: this.status,
      error: null,
      logs: [...this.logs]
    };

    const runtimeEvent: import('@/types/engine').RuntimeEvent = {
      id: `evt-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
      type: eventType,
      timestamp: Date.now(),
      sourceLocation: loc || this.currentLoc || undefined,
      metadata
    };

    this.emit({
      type: 'ENGINE_UPDATE',
      event: runtimeEvent,
      snapshot: state,
      timestamp: Date.now()
    });
  }
}
