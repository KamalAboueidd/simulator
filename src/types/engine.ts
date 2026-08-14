export interface SourceLocation {
  line: number;
  column: number;
  endLine?: number;
  endColumn?: number;
}

export interface HeapObject {
  id: string;
  address: string;
  value: any;
  type: string;
  size: number;
  references?: string[];
}

export interface StackFrame {
  id: string;
  functionName: string;
  line: number;
  scope: Record<string, any>;
  args: any[];
  thisBinding?: any;
}

export interface Environment {
  id: string;
  variables: Record<string, any>;
  outerEnvironmentId: string | null;
}

export interface ExecutionContext {
  id: string;
  type: 'global' | 'function' | 'eval';
  functionName?: string;
  lexicalEnvironmentId: string;
  variableEnvironmentId: string;
  thisValue: any;
  outerEnvironmentId: string | null;
  sourceLocation?: SourceLocation;
}

export interface Microtask {
  id: string;
  name: string;
  callbackNode?: any;
  args?: any[];
  source?: string;
  promiseToResolve?: any;
}

export interface Task {
  id: string;
  name: string;
  callbackNode?: any;
  args?: any[];
  source?: string;
}

export interface WebAPI {
  id: string;
  type: 'setTimeout' | 'setInterval' | 'fetch' | 'promise';
  delay?: number;
  expiresAt?: number;
  callbackNode: any;
}

export interface ConsoleEntry {
  id: string;
  method: 'log' | 'warn' | 'error' | 'info';
  values: any[];
  sourceLocation?: SourceLocation;
  virtualTime: number;
}

export type EventLoopState = 'IDLE' | 'CHECKING_MICROTASKS' | 'PICKING_MICROTASK' | 'CHECKING_TASKS' | 'PICKING_TASK' | 'COMPLETED' | 'EXECUTING_MACROTASK' | 'EXECUTING_MICROTASK';

export type RuntimeEventAction =
  | 'CALL_STACK_PUSH'
  | 'CALL_STACK_POP'
  | 'EXECUTION_CONTEXT_CREATED'
  | 'EXECUTION_CONTEXT_DESTROYED'
  | 'HEAP_ALLOCATE'
  | 'HEAP_UPDATE'
  | 'VARIABLE_DECLARED'
  | 'VARIABLE_UPDATED'
  | 'FUNCTION_CALL'
  | 'FUNCTION_RETURN'
  | 'CONSOLE_OUTPUT'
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
  | 'RUNTIME_ERROR'
  | 'STEP'
  | 'INIT'
  | 'COMPLETE';

export interface RuntimeEvent {
  id: string;
  type: RuntimeEventAction;
  virtualTime: number;
  sourceLocation?: SourceLocation;
  metadata?: any;
}

export interface RuntimeState {
  callStack: StackFrame[];
  heap: HeapObject[];
  executionContexts: ExecutionContext[];
  environments: Environment[];
  microtaskQueue: Microtask[];
  taskQueue: Task[];
  webAPIs: WebAPI[];
  consoleOutput: ConsoleEntry[];
  virtualTime: number;
  eventLoopState: EventLoopState;
  currentSourceLocation: SourceLocation | null;
  status: 'idle' | 'running' | 'paused' | 'error' | 'completed';
}

export interface RuntimeSnapshot {
  event: RuntimeEvent | null;
  state: RuntimeState;
}

export interface WebWorkerEvent {
  type: 'ENGINE_UPDATE' | 'INIT_SUCCESS' | 'COMPLETE' | 'ERROR';
  snapshot?: RuntimeSnapshot;
  error?: string;
  timestamp: number;
}
