'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { useJSEngine } from '@/hooks/useJSEngine';
import VisualizerDrawer from '@/components/dashboard/VisualizerDrawer';
import ControlBar from '@/components/visualizer/ControlBar';

const DynamicEditor = dynamic(() => import('@/components/editor/CodeEditor'), {
  ssr: false,
  loading: () => (
    <div className="flex-1 w-full flex items-center justify-center bg-white dark:bg-[#000000]">
      <div className="flex items-center gap-3">
        <div className="w-2 h-2 rounded-full bg-neutral-300 dark:bg-neutral-600 animate-bounce" />
        <div className="w-2 h-2 rounded-full bg-neutral-300 dark:bg-neutral-600 animate-bounce delay-75" />
        <div className="w-2 h-2 rounded-full bg-neutral-300 dark:bg-neutral-600 animate-bounce delay-150" />
      </div>
    </div>
  )
});

const DEFAULT_CODE = `// JS-Mastery Playground
// Write any JavaScript code here and visualize its execution.

function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

const result = fibonacci(4);
console.log("Fibonacci result:", result);
`;

export default function PlaygroundPage() {
  const { code, setCode, runCode, isRunning, callStack, memoryHeap, logs, error, reset, nextStep } = useJSEngine(DEFAULT_CODE);

  return (
    <div className="flex-1 min-h-0 flex flex-col w-full bg-white dark:bg-[#000000]">
      {/* Top Header Shell */}
      <header className="h-14 flex items-center justify-between px-4 md:px-6 border-b border-neutral-200 dark:border-[#222222] shrink-0 bg-neutral-50 dark:bg-[#0a0a0a]">
        <div>
          <h2 className="text-xs font-semibold tracking-widest uppercase text-emerald-600 dark:text-emerald-500 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            JS Playground
          </h2>
        </div>
        
        <ControlBar 
          isRunning={isRunning} 
          onRun={() => runCode(code)} 
          onStep={nextStep} 
          onReset={reset} 
        />
      </header>

      {/* Main Area */}
      <main className="flex-1 flex flex-col lg:flex-row min-h-0 relative">
        {/* Left: Editor */}
        <div className="flex-1 lg:w-1/2 flex flex-col min-h-0 relative border-b lg:border-b-0 lg:border-r border-neutral-200 dark:border-[#222222]">
          <DynamicEditor value={code} onChange={(val) => setCode(val || '')} />
        </div>
        
        {/* Right: Visualizer Panel */}
        <div className="flex-1 lg:w-1/2 flex flex-col min-h-0 relative bg-white dark:bg-[#000000]">
          <VisualizerDrawer 
            callStack={callStack}
            memoryHeap={memoryHeap}
            logs={logs}
            error={error}
          />
        </div>
      </main>
    </div>
  );
}
