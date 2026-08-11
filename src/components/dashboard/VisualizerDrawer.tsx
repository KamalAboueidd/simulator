'use client';

import React, { useState } from 'react';
import CallStackVisualizer from '@/components/visualizer/CallStackVisualizer';
import MemoryHeapVisualizer from '@/components/visualizer/MemoryHeapVisualizer';
import EventLoopVisualizer from '@/components/visualizer/EventLoopVisualizer';
import WebAPIsVisualizer from '@/components/visualizer/WebAPIsVisualizer';
import ConsoleOutput from '@/components/visualizer/ConsoleOutput';
import { CallStackFrame, MemoryHeapItem, QueuedTask, WebAPITimer } from '@/types/engine';

interface VisualizerDrawerProps {
  callStack: CallStackFrame[];
  memoryHeap: MemoryHeapItem[];
  macrotasks?: QueuedTask[];
  microtasks?: QueuedTask[];
  webAPIs?: WebAPITimer[];
  logs: string[];
  error: string | null;
}

export default function VisualizerDrawer({ callStack, memoryHeap, macrotasks = [], microtasks = [], webAPIs = [], logs, error }: VisualizerDrawerProps) {
  const [activeTabMobile, setActiveTabMobile] = useState<'console' | 'stack' | 'memory' | 'queues'>('console');
  const [activeTabBottom, setActiveTabBottom] = useState<'stack' | 'memory' | 'queues'>('stack');

  return (
    <div className="flex flex-col h-full bg-white dark:bg-[#0a0a0a] w-full">
      
      {/* Mobile View: Tabs for all three */}
      <div className="flex flex-col h-full lg:hidden w-full min-h-0">
        <div className="flex border-b border-neutral-200 dark:border-[#222222] shrink-0 bg-neutral-50 dark:bg-[#000000] overflow-x-auto hide-scrollbar">
          <button onClick={() => setActiveTabMobile('console')} className={`px-4 py-2.5 text-[11px] font-semibold uppercase tracking-widest transition-colors whitespace-nowrap ${activeTabMobile === 'console' ? 'border-b-2 border-emerald-500 text-neutral-900 dark:text-white bg-neutral-100 dark:bg-[#111111]' : 'text-neutral-500 border-b-2 border-transparent hover:bg-neutral-100 dark:hover:bg-[#111111]'}`}>Console</button>
          <button onClick={() => setActiveTabMobile('stack')} className={`px-4 py-2.5 text-[11px] font-semibold uppercase tracking-widest transition-colors whitespace-nowrap ${activeTabMobile === 'stack' ? 'border-b-2 border-emerald-500 text-neutral-900 dark:text-white bg-neutral-100 dark:bg-[#111111]' : 'text-neutral-500 border-b-2 border-transparent hover:bg-neutral-100 dark:hover:bg-[#111111]'}`}>Stack</button>
          <button onClick={() => setActiveTabMobile('memory')} className={`px-4 py-2.5 text-[11px] font-semibold uppercase tracking-widest transition-colors whitespace-nowrap ${activeTabMobile === 'memory' ? 'border-b-2 border-emerald-500 text-neutral-900 dark:text-white bg-neutral-100 dark:bg-[#111111]' : 'text-neutral-500 border-b-2 border-transparent hover:bg-neutral-100 dark:hover:bg-[#111111]'}`}>Memory</button>
          <button onClick={() => setActiveTabMobile('queues')} className={`px-4 py-2.5 text-[11px] font-semibold uppercase tracking-widest transition-colors whitespace-nowrap ${activeTabMobile === 'queues' ? 'border-b-2 border-emerald-500 text-neutral-900 dark:text-white bg-neutral-100 dark:bg-[#111111]' : 'text-neutral-500 border-b-2 border-transparent hover:bg-neutral-100 dark:hover:bg-[#111111]'}`}>Queues</button>
        </div>
        <div className="flex-1 min-h-0 w-full bg-neutral-50 dark:bg-[#000000] p-2">
          <div className="h-full w-full">
            {activeTabMobile === 'console' && <ConsoleOutput logs={logs} error={error} />}
            {activeTabMobile === 'stack' && <CallStackVisualizer callStack={callStack} />}
            {activeTabMobile === 'memory' && <MemoryHeapVisualizer memoryHeap={memoryHeap} />}
            {activeTabMobile === 'queues' && (
              <div className="flex flex-col gap-2 h-full">
                <WebAPIsVisualizer webAPIs={webAPIs} />
                <EventLoopVisualizer macrotasks={macrotasks} microtasks={microtasks} />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Desktop View: Split vertically (Top: Console, Bottom: Tabs for Stack/Memory) */}
      <div className="hidden lg:flex flex-col h-full w-full min-h-0">
        {/* Top half: Console */}
        <div className="flex-1 min-h-0 flex flex-col border-b border-neutral-200 dark:border-[#222222] bg-neutral-50 dark:bg-[#000000]">
          <div className="p-4 h-full">
            <ConsoleOutput logs={logs} error={error} />
          </div>
        </div>
        
        {/* Bottom half: Stack & Memory Tabs */}
        <div className="flex-1 min-h-0 flex flex-col bg-neutral-50 dark:bg-[#000000]">
          <div className="flex border-b border-neutral-200 dark:border-[#222222] shrink-0 overflow-x-auto hide-scrollbar">
            <button onClick={() => setActiveTabBottom('stack')} className={`px-6 py-2.5 text-[11px] font-semibold uppercase tracking-widest transition-colors whitespace-nowrap ${activeTabBottom === 'stack' ? 'border-b-2 border-emerald-500 text-neutral-900 dark:text-white bg-neutral-100 dark:bg-[#111111]' : 'text-neutral-500 border-b-2 border-transparent hover:bg-neutral-100 dark:hover:bg-[#111111]'}`}>Call Stack</button>
            <button onClick={() => setActiveTabBottom('memory')} className={`px-6 py-2.5 text-[11px] font-semibold uppercase tracking-widest transition-colors whitespace-nowrap ${activeTabBottom === 'memory' ? 'border-b-2 border-emerald-500 text-neutral-900 dark:text-white bg-neutral-100 dark:bg-[#111111]' : 'text-neutral-500 border-b-2 border-transparent hover:bg-neutral-100 dark:hover:bg-[#111111]'}`}>Memory Heap</button>
            <button onClick={() => setActiveTabBottom('queues')} className={`px-6 py-2.5 text-[11px] font-semibold uppercase tracking-widest transition-colors whitespace-nowrap ${activeTabBottom === 'queues' ? 'border-b-2 border-emerald-500 text-neutral-900 dark:text-white bg-neutral-100 dark:bg-[#111111]' : 'text-neutral-500 border-b-2 border-transparent hover:bg-neutral-100 dark:hover:bg-[#111111]'}`}>Event Loop Queues</button>
          </div>
          <div className="flex-1 min-h-0 p-4">
            {activeTabBottom === 'stack' && <CallStackVisualizer callStack={callStack} />}
            {activeTabBottom === 'memory' && <MemoryHeapVisualizer memoryHeap={memoryHeap} />}
            {activeTabBottom === 'queues' && (
              <div className="flex flex-col gap-4 h-full">
                <WebAPIsVisualizer webAPIs={webAPIs} />
                <EventLoopVisualizer macrotasks={macrotasks} microtasks={microtasks} />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
