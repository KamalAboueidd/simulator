/// <reference lib="webworker" />
import { WebWorkerEvent, CallStackFrame, MemoryHeapItem } from '../types/engine';

// Isolated Engine Simulator
// In a full implementation, this integrates with an AST parser (e.g., Acorn)
// to traverse nodes and simulate execution step-by-step.

class EngineSimulator {
  private code: string = '';
  private isRunning: boolean = false;
  private currentStep: number = 0;
  
  private callStack: CallStackFrame[] = [];
  private memoryHeap: MemoryHeapItem[] = [];

  constructor() {}

  public init(code: string) {
    this.code = code;
    this.isRunning = true;
    this.currentStep = 0;
    this.callStack = [];
    this.memoryHeap = [];
    
    this.pushEvent('INIT', { message: 'Engine initialized' });
    
    // Simulate initial Global Execution Context setup
    this.pushCallStackUpdate([{
      id: 'global-1',
      functionName: 'Global Execution Context',
      line: 1,
      scope: {},
      args: []
    }]);
  }

  public step() {
    if (!this.isRunning) return;
    
    this.currentStep++;
    
    try {
      // ---------------------------------------------------------
      // MOCK STEP LOGIC:
      // Replace with AST Node visitation logic in the future.
      // ---------------------------------------------------------
      
      if (this.currentStep === 1) {
        this.pushCallStackUpdate([
          ...this.callStack,
          { id: `fn-${this.currentStep}`, functionName: 'main()', line: 2, scope: { count: 10 }, args: [] }
        ]);
        
        this.pushHeapUpdate([
          { id: `heap-${this.currentStep}`, address: '0x00A1', type: 'number', value: 10, size: 8 }
        ]);
      } 
      else if (this.currentStep > 5) {
        this.isRunning = false;
        this.pushEvent('COMPLETE', { message: 'Execution finished' });
        return;
      }

      this.pushEvent('STEP', { step: this.currentStep, line: this.currentStep });
      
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
}

const engine = new EngineSimulator();

self.addEventListener("message", (event) => {
  const { action, payload } = event.data;

  try {
    switch (action) {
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
