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
  const { code, setCode, runCode, debugCode, isRunning, callStack, memoryHeap, macrotaskQueue, microtaskQueue, virtualTime, webAPIs, logs, error, reset, nextStep, prevStep, jumpToStep, canStepBackward, canStepForward, currentLoc, historyLength, activeIndex, history } = useJSEngine(DEFAULT_CODE);

  React.useEffect(() => {
    const mainElement = document.querySelector('main');
    if (mainElement) {
      mainElement.scrollTo({ top: 0, behavior: 'instant' });
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <div className="flex flex-col h-screen w-full bg-neutral-100 dark:bg-[#050505] text-neutral-900 dark:text-neutral-100 font-sans overflow-hidden">
      


      {/* 2. Main Dashboard Grid */}
      <main className="flex-1 p-2 md:p-4 gap-2 md:gap-4 flex flex-col min-h-0 overflow-y-auto custom-scrollbar">
        
        {/* Top Section: Editor & Console/Call Stack (Split Layout) */}
        <div className="h-[40vh] md:h-[45vh] shrink-0 flex flex-col md:flex-row gap-2 md:gap-4">
          
          {/* Left: Editor */}
          <div className="flex-[2] md:flex-[3] bg-white dark:bg-[#000000] border border-neutral-200 dark:border-[#222222] rounded-xl overflow-hidden shadow-sm flex flex-col relative min-w-0">
             <div className="bg-neutral-100 dark:bg-[#111111] px-4 py-2 border-b border-neutral-200 dark:border-[#222222] flex justify-between items-center shrink-0">
               <h3 className="text-[10px] md:text-xs font-semibold tracking-wider md:tracking-widest capitalize text-emerald-600 dark:text-emerald-500 flex items-center gap-1.5 md:gap-2 whitespace-nowrap">
                 <span className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                 JS Mastery Engine
               </h3>
               <ControlBar 
                 isRunning={isRunning} 
                 virtualTime={virtualTime}
                 canStepBackward={canStepBackward}
                 canStepForward={canStepForward}
                 onRun={() => runCode(code)} 
                 onDebug={() => debugCode(code)}
                 onStep={nextStep} 
                 onPrevStep={prevStep}
                 onReset={reset} 
               />
             </div>
             <div className="flex-1 min-h-0 p-2 relative">
                {currentLoc && (
                  <div 
                    className="absolute left-10 right-0 h-5 bg-emerald-500/10 border-l-2 border-emerald-500 pointer-events-none z-10 transition-all duration-200"
                    style={{ top: `${(currentLoc.line - 1) * 20 + 8}px` }}
                  />
                )}
                <DynamicEditor value={code} onChange={(val) => setCode(val || '')} highlightLoc={currentLoc} />
             </div>
          </div>

          {/* Right: Console & Call Stack */}
          <div className="flex-1 flex flex-col gap-2 md:gap-4 h-full min-w-[250px]">
             <ConsoleOutput logs={logs} error={error} />
             <CallStackVisualizer callStack={callStack} />
          </div>
        </div>

        {/* Engine State Section (3 Columns) */}
        <div className="flex flex-col md:flex-row gap-2 md:gap-4 flex-1 min-h-[250px] overflow-hidden pb-2">
           {/* Left Column: Web APIs & Timeline */}
           <div className="flex-1 flex flex-col gap-2 md:gap-4 min-w-[200px] overflow-hidden">
             {/* Web APIs */}
             <div className="flex-1 bg-white dark:bg-[#000000] border border-neutral-200 dark:border-[#222222] rounded-xl overflow-hidden shadow-sm flex flex-col min-h-0">
               <div className="bg-neutral-100 dark:bg-[#111111] px-4 py-2 border-b border-neutral-200 dark:border-[#222222] shrink-0 flex justify-between items-center">
                 <h3 className="text-xs font-semibold capitalize tracking-widest text-neutral-600 dark:text-neutral-400">Web APIs</h3>
                 <span className="text-[10px] bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 px-2 py-0.5 rounded-full font-medium">Timers, Fetch</span>
               </div>
               <div className="flex-1 p-3 overflow-y-auto min-h-0">
                 <WebAPIsVisualizer webAPIs={webAPIs} />
               </div>
             </div>
             
             {/* Execution Timeline */}
             <div className="h-[120px] shrink-0 bg-white dark:bg-[#000000] border border-neutral-200 dark:border-[#222222] rounded-xl overflow-hidden shadow-sm flex flex-col relative">
               <div className="bg-neutral-100 dark:bg-[#111111] px-4 py-2 border-b border-neutral-200 dark:border-[#222222] flex justify-between items-center shrink-0">
                 <h3 className="text-xs font-semibold capitalize tracking-widest text-neutral-600 dark:text-neutral-400">Execution Timeline</h3>
                 <div className="flex items-center gap-3">
                   <span className="text-[10px] text-neutral-500 font-mono">STEP {activeIndex + 1} / {historyLength}</span>
                   <button 
                     onClick={reset}
                     disabled={historyLength === 0}
                     className={`flex items-center justify-center p-1 rounded transition-colors ${
                       historyLength === 0 
                         ? 'text-neutral-300 dark:text-[#333333] cursor-not-allowed' 
                         : 'text-neutral-500 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-200 dark:hover:bg-[#222222]'
                     }`}
                     title="Clear Timeline"
                   >
                     <Trash2 size={14} />
                   </button>
                 </div>
               </div>
                <div className="flex-1 overflow-x-auto overflow-y-hidden custom-scrollbar px-4 pt-3 pb-4">
                    {historyLength === 0 ? (
                      <div className="text-xs text-neutral-500 italic h-full flex items-center">No execution history yet. Run the code.</div>
                    ) : (
                      <div className="flex items-center gap-1.5 w-max">
                      {history.map((item, index) => {
                        const isActive = index === activeIndex;
                        const isFuture = index > activeIndex;
                        return (
                          <button
                            key={index}
                            onClick={() => jumpToStep(index)}
                            className={`flex flex-col min-w-[90px] w-[90px] p-1.5 rounded-md border text-left transition-all ${
                              isActive 
                                ? 'bg-emerald-500/10 border-emerald-500 ring-1 ring-emerald-500 shadow-sm' 
                                : isFuture 
                                  ? 'bg-transparent border-neutral-200 dark:border-[#333333] opacity-50 hover:opacity-100' 
                                  : 'bg-neutral-50 dark:bg-[#111111] border-neutral-200 dark:border-[#222222] hover:border-emerald-500/50'
                            }`}
                          >
                            <span className={`text-[10px] font-mono ${isActive ? 'text-emerald-500' : 'text-neutral-500'}`}>
                              Step {index}
                            </span>
                            <span className={`text-xs font-semibold truncate ${isActive ? 'text-emerald-600 dark:text-emerald-400' : 'text-neutral-700 dark:text-neutral-300'}`}>
                              {item.event?.type || 'UNKNOWN'}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}
               </div>
             </div>
           </div>

           {/* Center Column: Event Loop Graphic (No Card) */}
           <div className="flex items-center justify-center shrink-0 w-full md:w-[150px] lg:w-[180px]">
             <EventLoopGraphic history={history} activeIndex={activeIndex} callStackLength={callStack.length} />
           </div>

           {/* Right Column: Queues & Memory Heap */}
           <div className="flex-[2] flex flex-col gap-4 min-w-[200px] overflow-y-auto custom-scrollbar pr-2 pb-2 h-full">
             {/* Queues */}
             <div className="shrink-0 h-[350px] bg-white dark:bg-[#000000] border border-neutral-200 dark:border-[#222222] rounded-xl overflow-hidden shadow-sm flex flex-col">
               <div className="bg-neutral-100 dark:bg-[#111111] px-4 py-2 border-b border-neutral-200 dark:border-[#222222] shrink-0">
                 <h3 className="text-xs font-semibold capitalize tracking-widest text-neutral-600 dark:text-neutral-400">Task Queues</h3>
               </div>
               <div className="flex-1 p-3 overflow-hidden min-h-0">
                 <EventLoopVisualizer macrotasks={macrotaskQueue} microtasks={microtaskQueue} />
               </div>
             </div>

             {/* Memory Heap */}
             <MemoryHeapVisualizer memoryHeap={memoryHeap} />
           </div>
        </div>

      </main>
    </div>
  );
}
