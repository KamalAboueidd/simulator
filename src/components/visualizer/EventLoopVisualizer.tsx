import React from 'react';
import { Task, Microtask } from '@/types/engine';
import { motion, AnimatePresence } from 'framer-motion';

interface EventLoopVisualizerProps {
  macrotasks?: Task[];
  microtasks?: Microtask[];
}

export default function EventLoopVisualizer({ macrotasks = [], microtasks = [] }: EventLoopVisualizerProps) {
  return (
    <div className="h-full flex flex-col gap-2 lg:gap-4 pb-2 w-full">
      {/* Microtask Queue */}
      <div className="flex-1 flex flex-col border border-neutral-200 dark:border-[#222222] rounded-lg overflow-hidden bg-white dark:bg-[#000000] shadow-sm">
        <div className="bg-neutral-100 dark:bg-[#111111] px-3 py-2 border-b border-neutral-200 dark:border-[#222222] flex justify-between items-center shrink-0">
          <h3 className="text-xs font-semibold text-neutral-700 dark:text-neutral-300 capitalize tracking-wider">Microtask Queue</h3>
          <span className="text-[10px] bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 px-2 py-0.5 rounded-full font-medium border border-purple-200 dark:border-purple-800/50">Promises</span>
        </div>
        <div className="flex-1 p-3 overflow-y-auto hide-scrollbar">
          <div className="flex flex-col gap-2">
            <AnimatePresence mode="popLayout">
              {microtasks.length === 0 ? (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-xs text-neutral-400 italic text-center py-4">
                  Queue is empty
                </motion.div>
              ) : (
                microtasks.map((task, index) => (
                  <motion.div
                    key={task.id}
                    layoutId={task.id}
                    initial={{ opacity: 0, x: -20, scale: 0.95 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: 20, scale: 0.95 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                    className="bg-white dark:bg-[#111111] border-l-4 border-l-purple-500 border border-neutral-200 dark:border-neutral-800 p-2 rounded-md shadow-sm flex flex-col gap-1 relative overflow-hidden"
                  >
                    <div className="flex justify-between items-start z-10">
                      <span className="text-xs font-semibold text-purple-700 dark:text-purple-400">{task.name}</span>
                      <span className="text-[9px] text-neutral-500 font-mono bg-purple-50 dark:bg-purple-900/30 px-1.5 py-0.5 rounded">Microtask</span>
                    </div>
                    {(task.source || task.callbackNode?.loc?.start?.line) && (
                      <span className="text-[10px] text-neutral-500 font-mono z-10">Ln {task.source || task.callbackNode?.loc?.start?.line || '?'}</span>
                    )}
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Macrotask Queue */}
      <div className="flex-1 flex flex-col border border-neutral-200 dark:border-[#222222] rounded-lg overflow-hidden bg-white dark:bg-[#000000] shadow-sm">
        <div className="bg-neutral-100 dark:bg-[#111111] px-3 py-2 border-b border-neutral-200 dark:border-[#222222] flex justify-between items-center shrink-0">
          <h3 className="text-xs font-semibold text-neutral-700 dark:text-neutral-300 capitalize tracking-wider">Macrotask Queue</h3>
          <span className="text-[10px] bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 px-2 py-0.5 rounded-full font-medium border border-orange-200 dark:border-orange-800/50">Timers, I/O</span>
        </div>
        <div className="flex-1 p-3 overflow-y-auto hide-scrollbar">
          <div className="flex flex-col gap-2">
            <AnimatePresence mode="popLayout">
              {macrotasks.length === 0 ? (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-xs text-neutral-400 italic text-center py-4">
                  Queue is empty
                </motion.div>
              ) : (
                macrotasks.map((task, index) => (
                  <motion.div
                    key={task.id}
                    layoutId={task.id}
                    initial={{ opacity: 0, x: -20, scale: 0.95 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: 20, scale: 0.95 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                    className="bg-white dark:bg-[#111111] border-l-4 border-l-orange-500 border border-neutral-200 dark:border-neutral-800 p-2 rounded-md shadow-sm flex flex-col gap-1 relative overflow-hidden"
                  >
                    <div className="flex justify-between items-start z-10">
                      <span className="text-xs font-semibold text-orange-700 dark:text-orange-400">{task.name}</span>
                      <span className="text-[9px] text-neutral-500 font-mono bg-orange-50 dark:bg-orange-900/30 px-1.5 py-0.5 rounded">Task</span>
                    </div>
                    {(task.source || task.callbackNode?.loc?.start?.line) && (
                      <span className="text-[10px] text-neutral-500 font-mono z-10">Ln {task.source || task.callbackNode?.loc?.start?.line || '?'}</span>
                    )}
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
