'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CallStackFrame } from '@/types/engine';

interface CallStackVisualizerProps {
  callStack: CallStackFrame[];
}

export default function CallStackVisualizer({ callStack }: CallStackVisualizerProps) {
  return (
    <div className="flex-1 bg-white dark:bg-[#000000] border border-neutral-200 dark:border-[#222222] rounded-xl overflow-hidden shadow-sm flex flex-col min-h-0">
      <div className="bg-neutral-100 dark:bg-[#111111] px-4 py-2 border-b border-neutral-200 dark:border-[#222222] shrink-0">
        <h3 className="text-xs font-semibold capitalize tracking-widest text-neutral-600 dark:text-neutral-400">Call Stack</h3>
      </div>
      <div className="flex-1 p-3 overflow-y-auto min-h-0 flex flex-col-reverse justify-start gap-2">
        <AnimatePresence mode="popLayout">
          {callStack.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-sm text-neutral-400 dark:text-[#888888] italic text-center py-4"
            >
              Call stack is empty
            </motion.div>
          )}
          {callStack.map((frame, index) => (
            <motion.div
              key={frame.id}
              layoutId={frame.id}
              layout
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
              className={`p-2 py-1.5 rounded-md border ${
                index === callStack.length - 1
                  ? 'bg-neutral-50 dark:bg-[#111111] border-neutral-300 dark:border-[#444444] shadow-sm dark:shadow-md'
                  : 'bg-white dark:bg-[#000000] border-neutral-200 dark:border-[#222222]'
              }`}
            >
              <div className="flex justify-between items-center">
                <span className="font-mono text-xs text-neutral-900 dark:text-[#ffffff] font-medium">{frame.functionName}</span>
                <span className="text-[10px] text-neutral-500 dark:text-[#888888]">Line {frame.line}</span>
              </div>
              {Object.keys(frame.scope).length > 0 && (
                <div className="mt-2 pt-2 border-t border-neutral-200 dark:border-[#222222]">
                  <div className="text-[10px] text-neutral-500 dark:text-[#888888] uppercase mb-1">Scope</div>
                  <div className="space-y-1">
                    {Object.entries(frame.scope).map(([key, value]) => {
                      let displayValue = 'undefined';
                      try {
                        if (typeof value === 'function') displayValue = '[Function]';
                        else if (value && typeof value === 'object') {
                          if (value.type === 'function') displayValue = '[Function]';
                          else displayValue = '[Object]';
                        }
                        else displayValue = String(value);
                      } catch (e) {
                        displayValue = '[Unknown]';
                      }
                      
                      return (
                        <div key={key} className="flex justify-between text-xs font-mono">
                          <span className="text-emerald-600 dark:text-emerald-400">{key}</span>
                          <span className="text-neutral-600 dark:text-[#888888]">{displayValue}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
