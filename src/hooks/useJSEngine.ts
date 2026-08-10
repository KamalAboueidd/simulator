import { useState, useEffect, useRef, useCallback } from 'react';
import { EngineState, WebWorkerEvent } from '@/types/engine';

const initialState: EngineState = {
  code: '',
  callStack: [],
  memoryHeap: [],
  executionContexts: [],
  currentStep: 0,
  currentLine: null,
  isRunning: false,
  error: null,
  logs: [],
};

export function useJSEngine(initialCode: string = '') {
  const [state, setState] = useState<EngineState>({ ...initialState, code: initialCode });
  const workerRef = useRef<Worker | null>(null);

  const setupWorker = useCallback(() => {
    const worker = new Worker(new URL('../workers/engine.worker.ts', import.meta.url));

    worker.onmessage = (event: MessageEvent<WebWorkerEvent>) => {
      const { type, payload, error } = event.data;

      switch (type) {
        case 'INIT':
          setState((prev) => ({ ...prev, isRunning: true, error: null, currentStep: 0 }));
          break;
        case 'STEP':
          setState((prev) => ({
            ...prev,
            currentStep: payload.step,
            currentLine: payload.line
          }));
          break;
        case 'CALL_STACK_UPDATE':
          setState((prev) => ({ ...prev, callStack: payload.callStack }));
          break;
        case 'HEAP_UPDATE':
          setState((prev) => ({ ...prev, memoryHeap: payload.memoryHeap }));
          break;
        case 'LOGS_UPDATE':
          setState((prev) => ({ ...prev, logs: [...prev.logs, ...payload.logs] }));
          break;
        case 'COMPLETE':
          setState((prev) => ({ ...prev, isRunning: false }));
          break;
        case 'ERROR':
          setState((prev) => ({ ...prev, isRunning: false, error: error || 'Unknown execution error' }));
          break;
      }
    };

    worker.onerror = (error) => {
      setState((prev) => ({ ...prev, isRunning: false, error: error.message }));
    };

    return worker;
  }, []);

  useEffect(() => {
    workerRef.current = setupWorker();

    return () => {
      if (workerRef.current) {
        workerRef.current.terminate();
        workerRef.current = null;
      }
    };
  }, [setupWorker]);

  const runCode = useCallback((code: string) => {
    setState({ ...initialState, code, isRunning: true });
    if (workerRef.current) {
      workerRef.current.postMessage({ action: 'RUN', payload: { code } });
    }
  }, []);

  const debugCode = useCallback((code: string) => {
    setState({ ...initialState, code, isRunning: true });
    if (workerRef.current) {
      workerRef.current.postMessage({ action: 'INIT', payload: { code } });
    }
  }, []);

  const nextStep = useCallback(() => {
    if (state.isRunning && workerRef.current) {
      workerRef.current.postMessage({ action: 'STEP' });
    }
  }, [state.isRunning]);

  const reset = useCallback(() => {
    setState(initialState);
    if (workerRef.current) {
      workerRef.current.terminate();
    }
    workerRef.current = setupWorker();
  }, [setupWorker]);

  const setCode = useCallback((newCode: string) => {
    setState((prev) => ({ ...prev, code: newCode }));
  }, []);

  return {
    ...state,
    setCode,
    runCode,
    debugCode,
    nextStep,
    reset,
  };
}
