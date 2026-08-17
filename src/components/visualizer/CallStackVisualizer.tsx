'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { StackFrame, ExecutionContext, Environment } from '@/types/engine';

interface CallStackVisualizerProps {
  callStack: StackFrame[];
  executionContexts?: ExecutionContext[];
  environments?: Environment[];
}

export default function CallStackVisualizer({ callStack, executionContexts = [], environments = [] }: CallStackVisualizerProps) {
  return (
    <div className="flex-1 bg-white dark:bg-[#000000] border border-neutral-200 dark:border-[#222222] rounded-xl overflow-hidden shadow-sm flex flex-col min-h-0">
      <div className="bg-neutral-100 dark:bg-[#111111] px-4 py-2 border-b border-neutral-200 dark:border-[#222222] shrink-0">
        <h3 className="text-xs font-semibold capitalize tracking-widest text-neutral-600 dark:text-neutral-400">Execution Context Stack</h3>
      </div>
      <div className="flex-1 p-4 overflow-y-auto min-h-0 flex flex-col-reverse justify-start gap-4 custom-scrollbar">
        <AnimatePresence mode="popLayout">
          {callStack.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-xs text-neutral-500 italic text-center py-6"
            >
              Call stack is empty
            </motion.div>
          )}
          {callStack.map((frame, index) => {
            const ctxId = frame.id.replace('frame-', '');
            const ctx = executionContexts.find(c => c.id === ctxId);
            const lexicalEnv = environments.find(e => e.id === ctx?.lexicalEnvironmentId);
            const outerEnvId = lexicalEnv?.outerEnvironmentId;
            const isActive = index === callStack.length - 1;

            const contextName = ctx?.type === 'global' ? 'Global' : (frame.functionName || 'anonymous');
            
            let outerName = '';
            if (outerEnvId && ctx?.type !== 'global') {
              if (outerEnvId === environments[0]?.id) outerName = 'Global Environment';
              else outerName = `Closure (${outerEnvId.split('-')[1]})`;
            }

            return (
              <motion.div
                key={frame.id}
                layoutId={frame.id}
                layout
                initial={{ opacity: 0, y: -20, scale: 0.95 }}
                animate={{ opacity: isActive ? 1 : 0.7, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.9 }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                className={`relative flex flex-col p-1.5 rounded-md border transition-all w-full shadow-sm overflow-hidden ${
                  isActive 
                    ? 'bg-emerald-50 dark:bg-emerald-900/10 border-emerald-400 ring-1 ring-emerald-500/30' 
                    : 'bg-white dark:bg-[#111111] border-neutral-200 dark:border-neutral-800'
                }`}
              >

                {isActive && (
                  <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-emerald-500" />
                )}

                {/* Header */}
                <div className="flex justify-between items-center pl-1.5 z-10">
                  <span className={`text-[12px] font-bold ${isActive ? 'text-emerald-700 dark:text-emerald-400' : 'text-neutral-700 dark:text-neutral-300'}`}>
                    {contextName}
                  </span>
                  {isActive && (
                    <span className="text-[9px] bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 px-1.5 py-0 rounded uppercase tracking-wider font-bold">Active</span>
                  )}
                </div>
                <div className="flex justify-between items-center pl-1.5 z-10">
                  <span className="text-[9px] text-neutral-500 font-mono">
                    Ln {frame.line}
                  </span>
                </div>

                {/* Divider */}
                <div className={`h-px w-full my-1 ${isActive ? 'bg-emerald-200 dark:bg-emerald-800/50' : 'bg-neutral-200 dark:bg-neutral-800'}`} />

                {/* Variables */}
                <div className="flex flex-col px-1.5 relative z-10">
                  {frame.thisBinding && (
                    <div className="flex justify-between items-center text-[10px] font-mono leading-tight mb-0.5">
                      <span className="text-blue-500 dark:text-blue-400 font-semibold">this</span>
                      <span className="text-neutral-500 italic text-[9px]">[Object]</span>
                    </div>
                  )}
                  
                  {Object.keys(frame.scope).length === 0 && !frame.thisBinding ? (
                    <div className="text-[10px] text-neutral-500 italic leading-none">
                      No local variables
                    </div>
                  ) : (
                    Object.entries(frame.scope).map(([key, value]) => {
                      let displayValue = 'undefined';
                      let valColor = 'text-neutral-500';
                      
                      try {
                        if (typeof value === 'function') {
                           displayValue = '[Function]';
                        }
                        else if (value && typeof value === 'object') {
                          if (value.type === 'function') {
                             displayValue = '[Function]';
                          }
                          else {
                             displayValue = '[Object]';
                          }
                        }
                        else if (typeof value === 'string') {
                           displayValue = `"${value}"`;
                           valColor = 'text-emerald-500 dark:text-emerald-400/80';
                        }
                        else if (typeof value === 'number') {
                           displayValue = String(value);
                           valColor = 'text-orange-500 dark:text-orange-400/80';
                        }
                        else {
                           displayValue = String(value);
                        }
                      } catch (e) {
                        displayValue = '[Unknown]';
                      }
                      
                      return (
                        <div key={key} className="flex justify-between items-center text-[11px] font-mono leading-tight mb-0.5">
                          <span className="text-blue-600 dark:text-blue-400 font-medium">{key}</span>
                          <span className={`truncate ml-2 ${valColor} ${displayValue.startsWith('[') ? 'text-[9px] italic' : ''}`} title={displayValue}>
                            {displayValue}
                          </span>
                        </div>
                      );
                    })
                  )}
                </div>

                {/* Outer Environment Link */}
                {outerName && (
                  <>
                    <div className={`h-px w-full my-1 ${isActive ? 'bg-emerald-200 dark:bg-emerald-800/50' : 'bg-neutral-200 dark:bg-neutral-800'}`} />
                    <div className="flex justify-between items-center px-2 pb-1 pt-0.5 z-10 bg-white/40 dark:bg-black/20 rounded-b-md mx-0.5">
                      <span className="text-[9px] text-neutral-500 dark:text-neutral-500 uppercase tracking-wider font-semibold flex items-center gap-1">
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>
                        Outer Env
                      </span>
                      <span className="text-[9px] font-mono text-blue-600 dark:text-blue-400 font-semibold">{outerName}</span>
                    </div>
                  </>
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
