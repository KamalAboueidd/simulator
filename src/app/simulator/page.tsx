'use client';

import React from 'react';
import { Trash2 } from 'lucide-react';
import dynamic from 'next/dynamic';
import { useJSEngine } from '@/hooks/useJSEngine';
import CallStackVisualizer from '@/components/visualizer/CallStackVisualizer';
import MemoryHeapVisualizer from '@/components/visualizer/MemoryHeapVisualizer';
import EventLoopVisualizer from '@/components/visualizer/EventLoopVisualizer';
import WebAPIsVisualizer from '@/components/visualizer/WebAPIsVisualizer';
import ConsoleOutput from '@/components/visualizer/ConsoleOutput';
import ControlBar from '@/components/visualizer/ControlBar';
import EventLoopGraphic from '@/components/visualizer/EventLoopGraphic';
import ExecutionTimeline from '@/components/visualizer/ExecutionTimeline';
import { motion, AnimatePresence } from 'framer-motion';

const DynamicEditor = dynamic(() => import('@/components/editor/CodeEditor'), {
  ssr: false,
  loading: () => (
    <div className="flex-1 flex items-center justify-center w-full h-full bg-white dark:bg-[#000000] min-h-0">
      <div className="w-6 h-6 border-2 border-neutral-300 border-t-neutral-900 dark:border-neutral-700 dark:border-t-white rounded-full animate-spin" />
    </div>
  )
});

const DEFAULT_CODE = `console.log('Start');

setTimeout(() => {
  console.log('Timeout');
}, 0);

Promise.resolve().then(() => {
  console.log('Promise');
});

console.log('End');
`;

export default function DashboardPage() {
  const { code, setCode, runCode, debugCode, isRunning, callStack, memoryHeap, macrotaskQueue, microtaskQueue, virtualTime, webAPIs, logs, error, reset, nextStep, prevStep, jumpToStep, canStepBackward, canStepForward, currentLoc, historyLength, activeIndex, history, eventLoopState, pausePlayback, resumePlayback, executionContexts, environments } = useJSEngine(DEFAULT_CODE);

  React.useEffect(() => {
    const mainElement = document.querySelector('main');
    if (mainElement) {
      mainElement.scrollTo({ top: 0, behavior: 'instant' });
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <div className="flex flex-col h-[100dvh] w-full bg-neutral-100 dark:bg-[#050505] text-neutral-900 dark:text-neutral-100 font-sans overflow-hidden">


      {/* 2. Main Dashboard Grid */}
      <main className="flex-1 p-2 md:p-4 gap-2 md:gap-4 flex flex-col min-h-0 overflow-y-auto custom-scrollbar pb-10 md:pb-4">
        
        {/* Top Section: Editor & Console/Call Stack (Split Layout) */}
        <div className="flex flex-col md:flex-row gap-2 md:gap-4 shrink-0 md:h-[45vh]">
          
          {/* Left: Editor */}
          <div className="h-[350px] md:h-auto flex-none md:flex-[3] bg-white dark:bg-[#000000] border border-neutral-200 dark:border-[#222222] rounded-xl overflow-hidden shadow-sm flex flex-col relative min-w-0">
             <div className="bg-neutral-100 dark:bg-[#111111] px-2 md:px-4 py-1.5 md:py-2 border-b border-neutral-200 dark:border-[#222222] flex justify-between items-center shrink-0 min-w-0 overflow-x-auto custom-scrollbar gap-2 w-full">
               <h3 className="text-[10px] md:text-xs font-semibold tracking-wider md:tracking-widest capitalize text-emerald-600 dark:text-emerald-500 flex items-center gap-1.5 md:gap-2 whitespace-nowrap shrink-0">
                 <span className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                 JS Mastery Engine
               </h3>
               <div className="flex-1 min-w-0 flex justify-end">
                 <ControlBar 
                   isRunning={isRunning} 
                   virtualTime={virtualTime}
                   canStepBackward={canStepBackward}
                   canStepForward={canStepForward}
                   hasHistory={historyLength > 0}
                   eventLoopState={eventLoopState}
                   currentEvent={history[activeIndex]?.event || null}
                   onRun={() => runCode(code)} 
                   onPause={pausePlayback}
                   onResume={resumePlayback}
                   onDebug={() => debugCode(code)}
                   onStep={nextStep} 
                   onPrevStep={prevStep}
                   onReset={reset} 
                 />
               </div>
             </div>
             <div className="flex-1 min-h-0 p-2 relative">
                <DynamicEditor value={code} onChange={(val) => setCode(val || '')} highlightLoc={currentLoc} />
             </div>
          </div>

          {/* Right: Console & Call Stack */}
          <div className="flex-none md:flex-[1.5] lg:flex-[1.25] flex flex-col gap-2 md:gap-4 min-w-[250px]">
             <div className="h-[150px] md:h-auto flex-none md:flex-1 flex flex-col min-h-0">
               <ConsoleOutput logs={logs} error={error} />
             </div>
             <div className="h-[250px] md:h-auto flex-none md:flex-1 flex flex-col min-h-0">
               <CallStackVisualizer callStack={callStack} executionContexts={executionContexts} environments={environments} />
             </div>
          </div>
        </div>

        {/* Engine State Section (3 Columns) */}
        <div className="flex flex-col md:flex-row gap-2 md:gap-4 flex-none md:flex-1 md:overflow-hidden pb-2">
           {/* Left Column: Web APIs & Timeline */}
           <div className="flex-none md:flex-1 flex flex-col gap-2 md:gap-4 min-w-[200px] md:overflow-hidden order-2 md:order-1">
             {/* Web APIs */}
             <div className="h-[200px] md:h-auto flex-none md:flex-1 bg-white dark:bg-[#000000] border border-neutral-200 dark:border-[#222222] rounded-xl overflow-hidden shadow-sm flex flex-col min-h-0">
               <div className="bg-neutral-100 dark:bg-[#111111] px-4 py-2 border-b border-neutral-200 dark:border-[#222222] shrink-0 flex justify-between items-center">
                 <h3 className="text-xs font-semibold capitalize tracking-widest text-neutral-600 dark:text-neutral-400">Web APIs</h3>
                 <span className="text-[10px] bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 px-2 py-0.5 rounded-full font-medium border border-amber-200 dark:border-amber-800/50">Timers, Fetch</span>
               </div>
               <div className="flex-1 p-3 overflow-y-auto min-h-0">
                 <WebAPIsVisualizer webAPIs={webAPIs} virtualTime={virtualTime} />
               </div>
             </div>
             
             {/* Execution Timeline */}
             <ExecutionTimeline 
               history={history}
               activeIndex={activeIndex}
               historyLength={historyLength}
               jumpToStep={jumpToStep}
               reset={reset}
             />
           </div>

           {/* Center Column: Event Loop Graphic (No Card) */}
           <div className="flex items-center justify-center shrink-0 w-full md:w-[200px] lg:w-[220px] h-[300px] md:h-auto order-1 md:order-2">
             <EventLoopGraphic 
               eventLoopState={eventLoopState} 
               currentEvent={history[activeIndex]?.event || null} 
               callStack={callStack}
             />
           </div>

           {/* Right Column: Queues & Memory Heap */}
           <div className="flex-none md:flex-[2] flex flex-col gap-4 min-w-[200px] md:overflow-y-auto custom-scrollbar pr-0 md:pr-2 pb-2 h-auto md:h-full order-3 md:order-3">
             {/* Queues */}
             <div className="shrink-0 h-[250px] md:h-[350px] bg-white dark:bg-[#000000] border border-neutral-200 dark:border-[#222222] rounded-xl overflow-hidden shadow-sm flex flex-col">
               <div className="bg-neutral-100 dark:bg-[#111111] px-4 py-2 border-b border-neutral-200 dark:border-[#222222] shrink-0">
                 <h3 className="text-xs font-semibold capitalize tracking-widest text-neutral-600 dark:text-neutral-400">Task Queues</h3>
               </div>
               <div className="flex-1 p-3 overflow-hidden min-h-0">
                 <EventLoopVisualizer macrotasks={macrotaskQueue} microtasks={microtaskQueue} />
               </div>
             </div>

             {/* Memory Heap */}
             <div className="h-[250px] md:h-auto flex-none md:flex-1 flex flex-col min-h-0">
               <MemoryHeapVisualizer memoryHeap={memoryHeap} environments={environments} />
             </div>
           </div>
        </div>

      </main>
    </div>
  );
}
