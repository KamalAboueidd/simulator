import React from 'react';
import { QueuedTask, WebAPITimer } from '@/types/engine';
import { motion, AnimatePresence } from 'framer-motion';

interface EventLoopVisualizerProps {
  macrotasks: QueuedTask[];
  microtasks: QueuedTask[];
  webAPIs?: WebAPITimer[];
}

export default function EventLoopVisualizer({ macrotasks, microtasks, webAPIs = [] }: EventLoopVisualizerProps) {
  return (
    <div className="h-full flex flex-col gap-4 overflow-y-auto pr-2 custom-scrollbar pb-6">
      {/* Web APIs */}
      <div className="flex-1 min-h-[150px] flex flex-col border border-neutral-200 dark:border-[#222222] rounded-lg overflow-hidden bg-white dark:bg-[#000000]">
        <div className="bg-neutral-100 dark:bg-[#111111] px-3 py-2 border-b border-neutral-200 dark:border-[#222222] flex justify-between items-center shrink-0">
          <h3 className="text-xs font-semibold text-neutral-700 dark:text-neutral-300 uppercase tracking-wider">Web APIs</h3>
          <span className="text-[10px] bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 px-2 py-0.5 rounded-full font-medium">Timers, Fetch</span>
        </div>
        <div className="flex-1 p-3 overflow-y-auto">
          <div className="flex flex-col gap-2">
            <AnimatePresence>
              {webAPIs.length === 0 ? (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-xs text-neutral-400 italic text-center py-4">
                  No pending Web APIs
                </motion.div>
              ) : (
                webAPIs.map((timer) => (
                  <motion.div
                    key={timer.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                    className="bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800/50 p-2.5 rounded-md flex justify-between items-center shadow-sm"
                  >
                    <span className="text-xs font-medium text-orange-700 dark:text-orange-400 font-mono">{timer.type}</span>
                    <span className="text-[10px] text-orange-500/70">expires at {timer.expiresAt}ms</span>
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Microtask Queue */}
      <div className="flex-1 min-h-[150px] flex flex-col border border-neutral-200 dark:border-[#222222] rounded-lg overflow-hidden bg-white dark:bg-[#000000]">
        <div className="bg-neutral-100 dark:bg-[#111111] px-3 py-2 border-b border-neutral-200 dark:border-[#222222] flex justify-between items-center shrink-0">
          <h3 className="text-xs font-semibold text-neutral-700 dark:text-neutral-300 uppercase tracking-wider">Microtask Queue</h3>
          <span className="text-[10px] bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 px-2 py-0.5 rounded-full font-medium">Promises</span>
        </div>
        <div className="flex-1 p-3 overflow-y-auto">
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
                    className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800/50 p-2.5 rounded-md flex justify-between items-center shadow-sm"
                  >
                    <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400 font-mono">{task.name}</span>
                    <span className="text-[10px] text-emerald-500/70">{task.source}</span>
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Macrotask Queue */}
      <div className="flex-1 min-h-[150px] flex flex-col border border-neutral-200 dark:border-[#222222] rounded-lg overflow-hidden bg-white dark:bg-[#000000]">
        <div className="bg-neutral-100 dark:bg-[#111111] px-3 py-2 border-b border-neutral-200 dark:border-[#222222] flex justify-between items-center shrink-0">
          <h3 className="text-xs font-semibold text-neutral-700 dark:text-neutral-300 uppercase tracking-wider">Macrotask Queue</h3>
          <span className="text-[10px] bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 px-2 py-0.5 rounded-full font-medium">Timers, I/O</span>
        </div>
        <div className="flex-1 p-3 overflow-y-auto">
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
                    className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800/50 p-2.5 rounded-md flex justify-between items-center shadow-sm"
                  >
                    <span className="text-xs font-medium text-blue-700 dark:text-blue-400 font-mono">{task.name}</span>
                    <span className="text-[10px] text-blue-500/70">{task.source}</span>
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
