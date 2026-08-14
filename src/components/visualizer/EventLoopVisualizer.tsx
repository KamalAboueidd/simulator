import React from 'react';
import { Task, Microtask } from '@/types/engine';
import { motion, AnimatePresence } from 'framer-motion';

interface EventLoopVisualizerProps {
  macrotasks?: Task[];
  microtasks?: Microtask[];
}

export default function EventLoopVisualizer({ macrotasks = [], microtasks = [] }: EventLoopVisualizerProps) {
  return (
    <div className="h-full flex flex-col gap-4 overflow-y-auto pr-2 custom-scrollbar pb-6">
      {/* Microtask Queue */}
      <div className="flex-1 flex flex-col border border-neutral-200 dark:border-[#222222] rounded-lg overflow-hidden bg-white dark:bg-[#000000]">
        <div className="bg-neutral-100 dark:bg-[#111111] px-3 py-2 border-b border-neutral-200 dark:border-[#222222] flex justify-between items-center shrink-0">
          <h3 className="text-xs font-semibold text-neutral-700 dark:text-neutral-300 capitalize tracking-wider">Microtask Queue</h3>
          <span className="text-[10px] bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 px-2 py-0.5 rounded-full font-medium border border-purple-200 dark:border-purple-800/50">Promises</span>
        </div>
        <div className="flex-1 p-3 overflow-y-auto hide-scrollbar">
          <div className="flex flex-col gap-2">
            <AnimatePresence>
              {microtasks.length === 0 ? (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-xs text-neutral-400 italic text-center py-4">
                  Queue is empty
                </motion.div>
              ) : (
                microtasks.map((task, index) => (
                  <motion.div
                    key={task.id}
                    layoutId={task.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                    className="bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800/50 p-2.5 rounded-md flex justify-between items-center shadow-sm"
                  >
                    <span className="text-xs font-medium text-purple-700 dark:text-purple-400 font-mono">{task.name}</span>
                    <span className="text-[10px] text-purple-500/70">{task.source}</span>
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Macrotask Queue */}
      <div className="flex-1 flex flex-col border border-neutral-200 dark:border-[#222222] rounded-lg overflow-hidden bg-white dark:bg-[#000000]">
        <div className="bg-neutral-100 dark:bg-[#111111] px-3 py-2 border-b border-neutral-200 dark:border-[#222222] flex justify-between items-center shrink-0">
          <h3 className="text-xs font-semibold text-neutral-700 dark:text-neutral-300 capitalize tracking-wider">Macrotask Queue</h3>
          <span className="text-[10px] bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 px-2 py-0.5 rounded-full font-medium border border-orange-200 dark:border-orange-800/50">Timers, I/O</span>
        </div>
        <div className="flex-1 p-3 overflow-y-auto hide-scrollbar">
          <div className="flex flex-col gap-2">
            <AnimatePresence>
              {macrotasks.length === 0 ? (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-xs text-neutral-400 italic text-center py-4">
                  Queue is empty
                </motion.div>
              ) : (
                macrotasks.map((task, index) => (
                  <motion.div
                    key={task.id}
                    layoutId={task.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                    className="bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800/50 p-2.5 rounded-md flex justify-between items-center shadow-sm"
                  >
                    <span className="text-xs font-medium text-orange-700 dark:text-orange-400 font-mono">{task.name}</span>
                    <span className="text-[10px] text-orange-500/70">{task.source}</span>
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
