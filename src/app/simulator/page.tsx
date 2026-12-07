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
    <div className="flex-1 w-full h-full bg-[var(--surface)] rounded-lg animate-pulse min-h-0" />
  )
});

const DEFAULT_CODE = ``;

export default function DashboardPage() {
  const [showMobileNotice, setShowMobileNotice] = React.useState(true);
  const [showSkeleton, setShowSkeleton] = React.useState(true);
  const { code, setCode, runCode, debugCode, isRunning, callStack, memoryHeap, macrotaskQueue, microtaskQueue, virtualTime, webAPIs, logs, error, reset, nextStep, prevStep, jumpToStep, canStepBackward, canStepForward, currentLoc, historyLength, activeIndex, history, eventLoopState, pausePlayback, resumePlayback, executionContexts, environments } = useJSEngine(DEFAULT_CODE);

  React.useEffect(() => {
    const timer = setTimeout(() => setShowSkeleton(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  React.useEffect(() => {
    const mainElement = document.querySelector('main');
    if (mainElement) {
      mainElement.scrollTo({ top: 0, behavior: 'instant' });
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  if (showSkeleton) {
    return (
      <div className="flex flex-col h-[100dvh] w-full bg-[var(--bg)] p-4 gap-4 overflow-hidden">
        <div className="flex flex-col md:flex-row gap-4 shrink-0 md:h-[45vh]">
          <div className="h-[350px] md:h-auto flex-none md:flex-[3] bg-[var(--surface)] rounded-xl animate-pulse" />
          <div className="flex-none md:flex-[1.5] lg:flex-[1.25] flex flex-col gap-4 min-w-[250px]">
            <div className="h-[150px] md:h-auto flex-1 bg-[var(--surface)] rounded-xl animate-pulse" />
            <div className="h-[250px] md:h-auto flex-1 bg-[var(--surface)] rounded-xl animate-pulse" />
          </div>
        </div>
        <div className="flex flex-col md:flex-row gap-4 flex-1 overflow-hidden">
          <div className="flex-1 flex flex-col gap-4">
            <div className="flex-1 bg-[var(--surface)] rounded-xl animate-pulse" />
            <div className="h-[160px] md:h-[180px] bg-[var(--surface)] rounded-xl animate-pulse" />
          </div>
          <div className="w-full md:w-[260px] lg:w-[310px] h-[340px] md:h-auto bg-[var(--surface)] rounded-xl animate-pulse" />
          <div className="flex-[2] flex flex-col gap-4">
            <div className="h-[240px] md:h-[220px] bg-[var(--surface)] rounded-xl animate-pulse" />
            <div className="flex-1 bg-[var(--surface)] rounded-xl animate-pulse" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-[100dvh] w-full bg-[var(--bg)] text-[var(--text)] font-sans overflow-hidden relative">

      {/* Mobile-only Desktop Recommendation Toast/Card */}
      {showMobileNotice && (
        <div className="md:hidden fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/70 backdrop-blur-md">
          <div className="w-full max-w-sm bg-[var(--surface)] rounded-xl p-5 text-center space-y-4">
            <p className="text-sm font-semibold text-[var(--text)] leading-relaxed">
              For a better experience, please open the Simulator on a PC or larger screen.
            </p>
            <button
              onClick={() => setShowMobileNotice(false)}
              className="px-6 py-1.5 bg-[var(--accent)] text-[var(--on-accent)] font-bold text-sm rounded-lg cursor-pointer"
            >
              OK
            </button>
          </div>
        </div>
      )}


      {/* 2. Main Dashboard Grid */}
      <main className="flex-1 p-4 gap-4 flex flex-col min-h-0 overflow-y-auto pb-10 md:pb-4">
        
        {/* Top Section: Editor & Console/Call Stack (Split Layout) */}
        <div className="flex flex-col md:flex-row gap-4 shrink-0 md:h-[45vh]">
          
          {/* Left: Editor */}
          <div className="h-[350px] md:h-auto flex-none md:flex-[3] bg-[var(--surface)] border border-[var(--border)] rounded-xl overflow-hidden flex flex-col relative min-w-0">
             <div className="bg-[var(--surface)] px-4 py-[14px] border-b border-[var(--border)] flex justify-end items-center shrink-0 min-w-0 overflow-visible relative z-20 gap-2 w-full">
               <div className="flex-1 min-w-0 flex justify-end">
                 <ControlBar 
                   isRunning={isRunning} 
                   hasCode={code.trim().length > 0}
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
             <div className="flex-1 min-h-0 p-4 relative">
                <DynamicEditor value={code} onChange={(val) => setCode(val || '')} highlightLoc={currentLoc} />
             </div>
          </div>

          {/* Right: Console & Call Stack */}
          <div className="flex-none md:flex-[1.5] lg:flex-[1.25] flex flex-col gap-4 min-w-[250px]">
             <div className="h-[150px] md:h-auto flex-none md:flex-1 flex flex-col min-h-0">
               <ConsoleOutput logs={logs} error={error} />
             </div>
             <div className="h-[250px] md:h-auto flex-none md:flex-1 flex flex-col min-h-0">
               <CallStackVisualizer callStack={callStack} executionContexts={executionContexts} environments={environments} />
             </div>
          </div>
        </div>

        {/* Engine State Section (3 Columns) */}
        <div className="flex flex-col md:flex-row gap-4 flex-none md:flex-1 md:overflow-hidden pb-2">
           {/* Left Column: Web APIs & Timeline */}
           <div className="flex-none md:flex-1 flex flex-col gap-4 min-w-[200px] md:overflow-hidden order-3 md:order-1">
             {/* Web APIs */}
             <div className="h-[200px] md:h-auto md:min-h-[140px] flex-none md:flex-1 bg-[var(--surface)] border border-[var(--border)] rounded-xl overflow-hidden flex flex-col min-h-0">
               <div className="bg-[var(--surface)] px-4 py-[14px] border-b border-[var(--border)] shrink-0 flex justify-between items-center">
                 <h3 className="text-[15px] font-bold tracking-normal text-[var(--text)]">Web APIs</h3>
                 <span className="text-[12px] bg-[var(--surface-2)] text-[var(--text-muted)] px-2.5 py-0.5 rounded-full font-semibold">Timers, Fetch</span>
               </div>
               <div className="flex-1 p-4 overflow-y-auto min-h-0">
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
           <div className="flex items-center justify-center shrink-0 w-full md:w-[260px] lg:w-[310px] h-[340px] md:h-auto order-1 md:order-2">
             <EventLoopGraphic 
               eventLoopState={eventLoopState} 
               currentEvent={history[activeIndex]?.event || null} 
               callStack={callStack}
             />
           </div>

           {/* Right Column: Queues & Memory Heap */}
           <div className="flex-none md:flex-[2] flex flex-col gap-4 min-w-[200px] md:overflow-y-auto pr-0 md:pr-2 pb-2 h-auto md:h-full order-2 md:order-3">
             {/* Queues */}
             <div className="shrink-0 h-[240px] md:h-[220px] bg-[var(--surface)] border border-[var(--border)] rounded-xl overflow-hidden flex flex-col">
               <div className="bg-[var(--surface)] px-4 py-[14px] border-b border-[var(--border)] shrink-0">
                 <h3 className="text-[15px] font-bold tracking-normal text-[var(--text)]">Task Queues</h3>
               </div>
               <div className="flex-1 px-4 pb-4 overflow-hidden min-h-0">
                 <EventLoopVisualizer macrotasks={macrotaskQueue} microtasks={microtaskQueue} />
               </div>
             </div>

             {/* Memory Heap */}
             <div className="h-[200px] md:h-auto flex-none md:flex-1 flex flex-col min-h-0">
               <MemoryHeapVisualizer memoryHeap={memoryHeap} environments={environments} />
             </div>
           </div>
        </div>

      </main>
    </div>
  );
}
