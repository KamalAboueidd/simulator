export interface MemoryHeapItem {
  id: string;
  address: string;
  value: any;
  type: string;
  size: number;
}

export interface MemoryHeapSnapshot {
  timestamp: number;
  items: MemoryHeapItem[];
  totalAllocated: number;
}

export interface CallStackFrame {
  id: string;
  functionName: string;
  line: number;
  scope: Record<string, any>;
  args: any[];
}

export interface ExecutionContext {
  id: string;
  type: 'Global' | 'Function' | 'Block';
  lexicalEnvironment: Record<string, any>;
  variableEnvironment: Record<string, any>;
  thisBinding: any;
}

export type WebWorkerEventType = 
  | 'INIT' 
  | 'STEP' 
  | 'CALL_STACK_UPDATE' 
  | 'HEAP_UPDATE' 
  | 'ERROR' 
  | 'COMPLETE'
  | 'LOGS_UPDATE';

export interface WebWorkerEvent {
  type: WebWorkerEventType;
  payload?: any;
  error?: string;
  timestamp: number;
}

export interface EngineState {
  code: string;
  callStack: CallStackFrame[];
  memoryHeap: MemoryHeapItem[];
  executionContexts: ExecutionContext[];
  currentStep: number;
  currentLine: number | null;
  isRunning: boolean;
  error: string | null;
  logs: string[];
  lastSnapshot?: MemoryHeapSnapshot;
}
