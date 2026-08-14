import { useState, useCallback, useRef, useEffect } from 'react';
import { RuntimeState, RuntimeEvent, WebWorkerEvent, RuntimeSnapshot, ConsoleEntry } from '../types/engine';

export interface EngineHistoryItem {
  event: RuntimeEvent | null;
  snapshot: RuntimeSnapshot;
}

const initialSnapshot: RuntimeState = {
  callStack: [],
  heap: [],
  executionContexts: [],
  environments: [],
  microtaskQueue: [],
  taskQueue: [],
  webAPIs: [],
  consoleOutput: [],
  virtualTime: 0,
  eventLoopState: 'IDLE',
  currentSourceLocation: null,
  status: 'idle',
};

export function useJSEngine(initialCode: string = '') {
  const [code, setCodeState] = useState(initialCode);
  
  const [history, setHistory] = useState<EngineHistoryItem[]>([]);
  const [activeIndex, setActiveIndex] = useState<number>(-1);
  const [isRunning, setIsRunning] = useState(false); // Controls playback animation
  const [isSimulationDone, setIsSimulationDone] = useState(false); // True when engine finishes execution
  const [error, setError] = useState<string | null>(null);

  const workerRef = useRef<Worker | null>(null);
  const isRunningRef = useRef(isRunning);

  useEffect(() => {
    isRunningRef.current = isRunning;
  }, [isRunning]);

  const reset = useCallback(() => {
    setIsRunning(false);
    setError(null);
    setHistory([]);
    setActiveIndex(-1);
    setIsSimulationDone(false);
  }, []);

  const setCode = useCallback((newCode: string) => {
    setCodeState(newCode);
    if (isRunning || history.length > 0) {
      reset();
    }
  }, [isRunning, history.length, reset]);

  useEffect(() => {
    // Instantiate web worker
    workerRef.current = new Worker(new URL('../workers/engine.worker.ts', import.meta.url));

    workerRef.current.onmessage = (e: MessageEvent) => {
      const { type, snapshot, error } = e.data as WebWorkerEvent;

      if (type === 'ERROR') {
        setError(error || 'An error occurred during execution');
        setIsRunning(false);
        setIsSimulationDone(true);
      }

      if (type === 'INIT_SUCCESS') {
        // Ready to receive steps
        setError(null);
        setHistory([]);
        setActiveIndex(-1);
      }

      if (type === 'ENGINE_UPDATE' && snapshot && snapshot.event) {
        setHistory((prev) => {
          return [...prev, { event: snapshot.event, snapshot }];
        });
      }

      if (type === 'COMPLETE') {
        setIsSimulationDone(true);
      }
    };

    return () => {
      if (workerRef.current) {
         workerRef.current.terminate();
      }
    };
  }, []);

  const runCode = useCallback((source: string, animate: boolean = true) => {
    reset();
    if (workerRef.current) {
      if (animate) {
        setIsRunning(true);
      } else {
        setIsRunning(false);
      }
      workerRef.current.postMessage({ action: 'RUN', payload: { code: source } });
    }
  }, [reset]);

  // Playback effect
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isRunning && activeIndex < history.length - 1) {
      timer = setTimeout(() => {
        setActiveIndex(prev => prev + 1);
      }, activeIndex === -1 ? 0 : 500); // Instant first step, then 500ms per step
    } else if (isRunning && history.length > 0 && activeIndex >= history.length - 1 && isSimulationDone) {
      setIsRunning(false); // Stop playback when done
    }
    return () => clearTimeout(timer);
  }, [isRunning, activeIndex, history.length, isSimulationDone]);

  const debugCode = useCallback((source: string) => {
    reset();
    if (workerRef.current) {
      workerRef.current.postMessage({ action: 'RUN', payload: { code: source } });
      // We start at index 0 manually without setting isRunning=true
      setActiveIndex(0);
    }
  }, [reset]);

  const nextStep = useCallback(() => {
    if (activeIndex < history.length - 1) {
       setActiveIndex(prev => prev + 1);
    }
  }, [activeIndex, history.length]);

  const prevStep = useCallback(() => {
    if (activeIndex > 0) {
      setActiveIndex(prev => prev - 1);
    }
  }, [activeIndex]);

  const jumpToStep = useCallback((index: number) => {
    if (index >= 0 && index < history.length) {
      setActiveIndex(index);
    }
  }, [history.length]);

  const pausePlayback = useCallback(() => {
    setIsRunning(false);
  }, []);

  const resumePlayback = useCallback(() => {
    if (activeIndex < history.length - 1) {
      setIsRunning(true);
    }
  }, [activeIndex, history.length]);

  const currentState = activeIndex >= 0 && activeIndex < history.length 
    ? history[activeIndex].snapshot.state 
    : initialSnapshot;

  const canStepBackward = history.length > 0 && activeIndex > 0;
  const canStepForward = (history.length > 0 && activeIndex < history.length - 1) || (!isSimulationDone && history.length > 0);

  return {
    // Map the new standardized RuntimeState properties to the aliases the UI currently expects
    callStack: currentState.callStack,
    memoryHeap: currentState.heap,
    macrotaskQueue: currentState.taskQueue,
    microtaskQueue: currentState.microtaskQueue,
    webAPIs: currentState.webAPIs,
    virtualTime: currentState.virtualTime,
    logs: currentState.consoleOutput,
    currentLoc: currentState.currentSourceLocation,
    status: currentState.status,
    eventLoopState: currentState.eventLoopState,
    executionContexts: currentState.executionContexts,
    environments: currentState.environments,
    error: currentState.status === 'error' ? 'An error occurred during execution' : error,
    
    code,
    setCode,
    runCode,
    debugCode,
    isRunning,
    
    // Time travel
    history,
    historyLength: history.length,
    activeIndex,
    canStepBackward,
    canStepForward,
    
    // Methods
    nextStep,
    prevStep,
    jumpToStep,
    reset,
    pausePlayback,
    resumePlayback
  };
}
