'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MemoryHeapItem } from '@/types/engine';

interface MemoryHeapVisualizerProps {
  memoryHeap: MemoryHeapItem[];
}

export default function MemoryHeapVisualizer({ memoryHeap }: MemoryHeapVisualizerProps) {
  return (
    <div className="shrink-0 h-[175px] bg-white dark:bg-[#000000] border border-neutral-200 dark:border-[#222222] rounded-xl overflow-hidden shadow-sm flex flex-col">
      <div className="bg-neutral-100 dark:bg-[#111111] px-4 py-2 border-b border-neutral-200 dark:border-[#222222] shrink-0">
        <h3 className="text-xs font-semibold capitalize tracking-widest text-neutral-600 dark:text-neutral-400">Memory Heap</h3>
      </div>
      <div className="flex-1 p-3 overflow-y-auto min-h-0">
        <AnimatePresence mode="popLayout">
          {memoryHeap.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-sm text-neutral-400 dark:text-[#888888] italic text-center py-4"
            >
              Heap is empty
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {memoryHeap.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="p-3 bg-neutral-50 dark:bg-[#111111] border border-neutral-200 dark:border-[#222222] rounded-md shadow-sm"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-mono text-neutral-500 dark:text-[#888888] bg-neutral-200 dark:bg-[#222222] px-1.5 py-0.5 rounded">
                      {item.address}
                    </span>
                    <span className="text-[10px] uppercase text-neutral-400 dark:text-[#888888] tracking-wider">{item.type}</span>
                  </div>
                  <div className="text-sm text-neutral-800 dark:text-white font-mono break-all">
                    {typeof item.value === 'object' ? JSON.stringify(item.value, null, 2) : String(item.value)}
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
