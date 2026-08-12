import { useState, useCallback, useRef, useEffect } from 'react';
import { EngineState, RuntimeEvent, WebWorkerEvent } from '../types/engine';
import { SimulationEngine } from '../engine';

export interface EngineHistoryItem {
  event: RuntimeEvent | null;
  snapshot: EngineState;
}

const initialSnapshot: EngineState = {
  code: '',
  callStack: [],
  memoryHeap: [],
  executionContexts: [],
  macrotaskQueue: [],
  microtaskQueue: [],
  webAPIs: [],
  virtualTime: 0,
  currentLoc: null,
  isRunning: false,
  status: 'idle',
  error: null,
  logs: [],
};

export function useJSEngine(initialCode: string = '') {
  const [code, setCodeState] = useState(initialCode);
  
  const [history, setHistory] = useState<EngineHistoryItem[]>([]);
  const [activeIndex, setActiveIndex] = useState<number>(-1);
  const [isRunning, setIsRunning] = useState(false); // Controls playback animation
  const [isSimulationDone, setIsSimulationDone] = useState(false); // True when engine finishes execution
  const [error, setError] = useState<string | null>(null);

  const engineRef = useRef<SimulationEngine | null>(null);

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
    // Instantiate engine directly on the client side
    engineRef.current = new SimulationEngine((e: WebWorkerEvent) => {
      const { type, event, snapshot, error } = e;

      if (type === 'ERROR') {
        setError(error || 'An error occurred during execution');
        setIsRunning(false);
        setIsSimulationDone(true);
      }

      if (type === 'INIT_SUCCESS') {
        setIsRunning(false);
        setIsSimulationDone(false);
        setError(null);
        setHistory([]);
        setActiveIndex(-1);
        return;
      }

      if (type === 'ENGINE_UPDATE' && snapshot && event) {
        setHistory((prev) => [...prev, { event, snapshot }]);
        // Always snap to latest when running
        setActiveIndex((prev) => prev + 1);
      }

      if (type === 'COMPLETE') {
        setIsRunning(false);
        setIsSimulationDone(true);
      }
    });

    return () => {
      engineRef.current = null;
    };
  }, []);

  const runCode = useCallback((source: string, animate: boolean = true) => {
    if (engineRef.current) {
      engineRef.current.init(source);
      // Generate all history synchronously in the background (main thread still, but fast)
      engineRef.current.run();
      
      if (animate) {
        // Start playback from step 0
        setActiveIndex(0);
        setIsRunning(true);
      } else {
        setIsRunning(false);
      }
    }
  }, []);

  // Playback effect
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isRunning && activeIndex < history.length - 1) {
      timer = setTimeout(() => {
        setActiveIndex(prev => prev + 1);
      }, 500); // 500ms per step
    } else if (isRunning && activeIndex >= history.length - 1) {
      setIsRunning(false); // Stop playback when done
    }
    return () => clearTimeout(timer);
  }, [isRunning, activeIndex, history.length]);

  const debugCode = useCallback((source: string) => {
    if (engineRef.current) {
      engineRef.current.init(source);
      engineRef.current.step(); // Execute first step
    }
  }, []);

  const nextStep = useCallback(() => {
    // If we are time-traveling, just move forward in history without calling engine
    if (activeIndex < history.length - 1) {
       setActiveIndex(prev => prev + 1);
       return;
    }
    // Otherwise, ask engine for next step
    if (engineRef.current) {
      engineRef.current.step();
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

  const currentState = activeIndex >= 0 && activeIndex < history.length 
    ? history[activeIndex].snapshot 
    : initialSnapshot;

  const canStepBackward = history.length > 0 && activeIndex > 0;
  const canStepForward = (history.length > 0 && activeIndex < history.length - 1) || (!isSimulationDone && history.length > 0);

  return {
    // Spread the active snapshot for easy access by the UI
    ...currentState,
    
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
    reset
  };
}
