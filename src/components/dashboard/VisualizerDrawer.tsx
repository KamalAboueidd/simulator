'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import CallStackVisualizer from '@/components/visualizer/CallStackVisualizer';
import MemoryHeapVisualizer from '@/components/visualizer/MemoryHeapVisualizer';
import ConsoleOutput from '@/components/visualizer/ConsoleOutput';
import { CallStackFrame, MemoryHeapItem } from '@/types/engine';

interface VisualizerDrawerProps {
  callStack: CallStackFrame[];
  memoryHeap: MemoryHeapItem[];
  logs: string[];
  error: string | null;
}

export default function VisualizerDrawer({ callStack, memoryHeap, logs, error }: VisualizerDrawerProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-t border-neutral-200 dark:border-[#222222] bg-white dark:bg-[#0a0a0a] flex flex-col shrink-0">
      
      {/* Drawer Handle */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="h-10 px-4 flex items-center justify-between w-full hover:bg-neutral-100 dark:hover:bg-[#111111] transition-colors focus:outline-none"
      >
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)] animate-pulse" />
          <span className="text-[11px] font-semibold text-neutral-600 dark:text-neutral-400 tracking-widest uppercase">
            Advanced Engine Tools
          </span>
        </div>
        <svg 
          className={`w-4 h-4 text-neutral-500 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} 
          fill="none" viewBox="0 0 24 24" stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 15l7-7 7 7" />
        </svg>
      </button>

      {/* Drawer Content */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 350, opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-neutral-200 dark:border-[#222222]"
          >
            <div className="p-4 h-full grid grid-cols-1 lg:grid-cols-3 gap-4 bg-neutral-50 dark:bg-[#000000]">
              <div className="col-span-1 min-h-0 h-full">
                <CallStackVisualizer callStack={callStack} />
              </div>
              <div className="col-span-1 min-h-0 h-full">
                <MemoryHeapVisualizer memoryHeap={memoryHeap} />
              </div>
              <div className="col-span-1 min-h-0 h-full">
                <ConsoleOutput logs={logs} error={error} />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
