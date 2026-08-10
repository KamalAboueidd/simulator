/// <reference lib="webworker" />
import { WebWorkerEvent, CallStackFrame, MemoryHeapItem } from '../types/engine';

// Isolated Engine Simulator
// In a full implementation, this integrates with an AST parser (e.g., Acorn)
// to traverse nodes and simulate execution step-by-step.

import { Interpreter } from './interpreter';

class EngineSimulator {
  private code: string = '';
  private isRunning: boolean = false;
  private interpreter: Interpreter | null = null;
  private callStack: CallStackFrame[] = [];
  private memoryHeap: MemoryHeapItem[] = [];

  constructor() {}

  public init(code: string) {
    this.code = code;
    this.isRunning = true;
    this.callStack = [];
    this.memoryHeap = [];
    
    this.pushEvent('INIT', { message: 'Engine initialized' });
    
    try {
      this.interpreter = new Interpreter(
        code,
        (stack, heap, line) => {
          this.pushCallStackUpdate(stack);
          this.pushHeapUpdate(heap);
          this.pushEvent('STEP', { step: 0, line });
        },
        (logs) => {
          this.pushEvent('LOGS_UPDATE', { logs });
        }
      );
    } catch (e: any) {
      this.pushEvent('ERROR', { message: `Parse Error: ${e.message}` });
      this.isRunning = false;
    }
  }

  public step() {
    if (!this.isRunning || !this.interpreter) return;
    
    try {
      const hasMoreSteps = this.interpreter.step();
      if (!hasMoreSteps) {
        this.isRunning = false;
        this.pushEvent('COMPLETE', { message: 'Execution finished' });
      }
    } catch (error: any) {
      this.isRunning = false;
      this.pushEvent('ERROR', { message: error.message });
    }
  }

  private pushCallStackUpdate(stack: CallStackFrame[]) {
    this.callStack = stack;
    this.pushEvent('CALL_STACK_UPDATE', { callStack: this.callStack });
  }

  private pushHeapUpdate(heap: MemoryHeapItem[]) {
    this.memoryHeap = heap;
    this.pushEvent('HEAP_UPDATE', { memoryHeap: this.memoryHeap });
  }

  private pushEvent(type: import('../types/engine').WebWorkerEventType, payload?: any) {
    self.postMessage({
      type,
      payload,
      timestamp: Date.now()
    } as WebWorkerEvent);
  }

  public run(code: string) {
    this.code = code;
    this.pushEvent('INIT', { message: 'Engine initialized for run' });
    
    const logs: string[] = [];
    
    // Create a custom console to capture logs
    const customConsole = {
      log: (...args: any[]) => {
        logs.push(args.map(arg => typeof arg === 'object' ? JSON.stringify(arg) : String(arg)).join(' '));
      },
      error: (...args: any[]) => {
        logs.push('[ERROR] ' + args.map(arg => typeof arg === 'object' ? JSON.stringify(arg) : String(arg)).join(' '));
      },
      warn: (...args: any[]) => {
        logs.push('[WARN] ' + args.map(arg => typeof arg === 'object' ? JSON.stringify(arg) : String(arg)).join(' '));
      }
    };

    try {
      // Execute the code using new Function, passing our custom console
      const execute = new Function('console', code);
      execute(customConsole);
      this.pushEvent('LOGS_UPDATE', { logs });
      this.pushEvent('COMPLETE', { message: 'Execution finished' });
    } catch (error: any) {
      this.pushEvent('ERROR', { message: error.message });
    }
  }
}

const engine = new EngineSimulator();

self.addEventListener("message", (event) => {
  const { action, payload } = event.data;

  try {
    switch (action) {
      case 'RUN':
        engine.run(payload.code);
        break;
      case 'INIT':
        engine.init(payload.code);
        break;
      case 'STEP':
        engine.step();
        break;
      default:
        console.warn(`Unknown action: ${action}`);
    }
  } catch (error: any) {
    self.postMessage({
      type: 'ERROR',
      error: error.message,
      timestamp: Date.now()
    } as WebWorkerEvent);
  }
});
