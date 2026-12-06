import React from 'react';
import { Task, Microtask } from '@/types/engine';
import { motion, AnimatePresence } from 'framer-motion';

interface EventLoopVisualizerProps {
  macrotasks?: Task[];
  microtasks?: Microtask[];
}

export default function EventLoopVisualizer({ macrotasks = [], microtasks = [] }: EventLoopVisualizerProps) {
  return (
    <div className="h-full grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
      {/* Microtask Queue */}
      <div className="flex flex-col rounded-xl overflow-hidden bg-[var(--surface-2)]">
        <div className="px-4 py-3 flex justify-between items-center shrink-0">
          <h3 className="text-[15px] font-bold tracking-normal text-[var(--text)]">Microtask Queue</h3>
          <span className="text-[12px] bg-[var(--surface)] text-[var(--text-muted)] px-2.5 py-0.5 rounded-full font-semibold">Promises</span>
        </div>
        <div className="flex-1 px-4 pb-4 overflow-y-auto hide-scrollbar">
          <div className="flex flex-col gap-2">
            <AnimatePresence mode="popLayout">
              {microtasks.length === 0 ? (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-sm font-medium text-[var(--text-muted)] text-center py-4">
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
                    className={`bg-[var(--surface)] p-3 rounded-lg flex flex-col gap-1 relative overflow-hidden ${index === 0 ? 'border-2 border-[var(--accent)]' : ''}`}
                  >
                    <div className="flex justify-between items-start z-10">
                      <span className="text-sm font-semibold text-[var(--text)]">{task.name}</span>
                      <span className="text-xs text-[var(--text-muted)] font-mono font-semibold bg-[var(--surface-2)] px-2 py-0.5 rounded-full">Microtask</span>
                    </div>
                    {(task.source || task.callbackNode?.loc?.start?.line) && (
                      <span className="text-xs text-[var(--text-muted)] font-mono font-medium z-10">Ln {task.source || task.callbackNode?.loc?.start?.line || '?'}</span>
                    )}
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Macrotask Queue */}
      <div className="flex flex-col rounded-xl overflow-hidden bg-[var(--surface-2)]">
        <div className="px-4 py-3 flex justify-between items-center shrink-0">
          <h3 className="text-[15px] font-bold tracking-normal text-[var(--text)]">Macrotask Queue</h3>
          <span className="text-[12px] bg-[var(--surface)] text-[var(--text-muted)] px-2.5 py-0.5 rounded-full font-semibold">Timers, I/O</span>
        </div>
        <div className="flex-1 px-4 pb-4 overflow-y-auto hide-scrollbar">
          <div className="flex flex-col gap-2">
            <AnimatePresence mode="popLayout">
              {macrotasks.length === 0 ? (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-sm font-medium text-[var(--text-muted)] text-center py-4">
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
                    className={`bg-[var(--surface)] p-3 rounded-lg flex flex-col gap-1 relative overflow-hidden ${index === 0 ? 'border-2 border-[var(--accent)]' : ''}`}
                  >
                    <div className="flex justify-between items-start z-10">
                      <span className="text-sm font-semibold text-[var(--text)]">{task.name}</span>
                      <span className="text-xs text-[var(--text-muted)] font-mono font-semibold bg-[var(--surface-2)] px-2 py-0.5 rounded-full">Task</span>
                    </div>
                    {(task.source || task.callbackNode?.loc?.start?.line) && (
                      <span className="text-xs text-[var(--text-muted)] font-mono font-medium z-10">Ln {task.source || task.callbackNode?.loc?.start?.line || '?'}</span>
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
