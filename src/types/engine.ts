export interface MemoryHeapItem {
  id: string;
  address: string;
  value: any;
  type: string;
  size: number;
  references?: string[];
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
  thisBinding?: any;
}

export interface ExecutionContext {
  id: string;
  type: 'global' | 'function' | 'eval';
  functionName?: string;
  lexicalEnvironmentId: string;
  variableEnvironmentId: string;
  thisValue: any;
  outerEnvironmentId: string | null;
  sourceLocation?: { line: number, column: number };
}

export interface QueuedTask {
  id: string;
  name: string;
  callbackId?: string;
  callbackNode?: any;
  callbackEnv?: any;
  delay?: number;
  source?: string;
}

export interface WebAPITimer {
  id: string;
  type: 'setTimeout' | 'setInterval';
  delay: number;
  expiresAt: number;
  callbackNode: any;
  callbackEnv: any;
}

export type RuntimeEventAction =
    | 'CALL_STACK_PUSH'
    | 'CALL_STACK_POP'
    | 'EXECUTION_CONTEXT_CREATED'
    | 'EXECUTION_CONTEXT_DESTROYED'
    | 'HEAP_ALLOCATE'
    | 'HEAP_UPDATE'
    | 'VARIABLE_DECLARED'
    | 'VARIABLE_UPDATED'
    | 'WEB_API_REGISTERED'
    | 'WEB_API_COMPLETED'
    | 'MICROTASK_ENQUEUED'
    | 'MICROTASK_STARTED'
    | 'MICROTASK_COMPLETED'
    | 'TASK_ENQUEUED'
    | 'TASK_STARTED'
    | 'TASK_COMPLETED'
    | 'EVENT_LOOP_CHECK'
    | 'EVENT_LOOP_PICK_MICROTASK'
    | 'EVENT_LOOP_PICK_TASK'
    | 'CONSOLE_OUTPUT'
    | 'FUNCTION_CALL'
    | 'FUNCTION_RETURN'
    | 'RUNTIME_ERROR'
    | 'STEP'
    | 'INIT'
    | 'COMPLETE';

export interface SourceLocation {
  line: number;
  column: number;
  endLine?: number;
  endColumn?: number;
}

export interface RuntimeEvent {
  id: string;
  type: RuntimeEventAction;
  timestamp: number;
  sourceLocation?: SourceLocation;
  metadata?: any;
}

export interface WebWorkerEvent {
  type: 'ENGINE_UPDATE' | 'INIT_SUCCESS' | 'COMPLETE' | 'ERROR';
  event?: RuntimeEvent;
  snapshot?: EngineState;
  error?: string;
  timestamp: number;
}

export interface EngineState {
  code: string;
  callStack: CallStackFrame[];
  memoryHeap: MemoryHeapItem[];
  executionContexts: ExecutionContext[];
  macrotaskQueue: QueuedTask[];
  microtaskQueue: QueuedTask[];
  webAPIs: WebAPITimer[];
  virtualTime: number;
  currentLoc: SourceLocation | null;
  isRunning: boolean;
  status: 'idle' | 'running' | 'paused' | 'error' | 'completed';
  error: string | null;
  logs: string[];
}
