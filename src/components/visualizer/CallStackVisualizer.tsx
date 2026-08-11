'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CallStackFrame } from '@/types/engine';

interface CallStackVisualizerProps {
  callStack: CallStackFrame[];
}

export default function CallStackVisualizer({ callStack }: CallStackVisualizerProps) {
  return (
    <div className="flex flex-col h-full bg-[#0a0a0a] border border-[#222222] rounded-md overflow-hidden">
      <div className="px-4 py-2 border-b border-[#222222] bg-[#000000]">
        <h3 className="text-xs font-semibold text-[#888888] tracking-widest uppercase">Call Stack</h3>
      </div>
      <div className="flex-1 p-4 overflow-y-auto bg-[#000000] flex flex-col-reverse justify-start gap-2">
        <AnimatePresence mode="popLayout">
          {callStack.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-sm text-[#888888] italic text-center py-4"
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
              className={`p-3 rounded-md border ${
                index === callStack.length - 1
                  ? 'bg-[#111111] border-[#444444] shadow-md'
                  : 'bg-[#000000] border-[#222222]'
              }`}
            >
              <div className="flex justify-between items-center mb-1">
                <span className="font-mono text-sm text-[#ffffff] font-medium">{frame.functionName}</span>
                <span className="text-xs text-[#888888]">Line {frame.line}</span>
              </div>
              {Object.keys(frame.scope).length > 0 && (
                <div className="mt-2 pt-2 border-t border-[#222222]">
                  <div className="text-[10px] text-[#888888] uppercase mb-1">Scope</div>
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
                          <span className="text-emerald-400">{key}</span>
                          <span className="text-[#888888]">{displayValue}</span>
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
