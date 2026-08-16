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
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: isActive ? 1 : 0.6, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className={`relative flex flex-col p-1.5 rounded-md border bg-neutral-50 dark:bg-[#0a0a0a] transition-all w-full ${
                  isActive 
                    ? 'border-emerald-500/30 ring-1 ring-emerald-500/20' 
                    : 'border-neutral-200 dark:border-[#222222]'
                }`}
              >
                {isActive && (
                  <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-emerald-500 rounded-l-md" />
                )}

                {/* Header */}
                <div className="flex justify-between items-center pl-1.5">
                  <span className="text-[11px] font-semibold text-emerald-500 dark:text-emerald-400">
                    {contextName}
                  </span>
                  <span className="text-[9px] text-neutral-500 font-mono">
                    Line {frame.line}
                  </span>
                </div>

                {/* Divider */}
                <div className="h-px w-full bg-neutral-200 dark:bg-[#222222] my-1" />

                {/* Variables */}
                <div className="flex flex-col px-1.5 pt-0.5 pb-0">
                  {frame.thisBinding && (
                    <div className="flex justify-between items-center text-[10px] font-mono leading-tight">
                      <span className="text-blue-400 font-medium">this</span>
                      <span className="text-neutral-500 italic text-[9px]">[Object]</span>
                    </div>
                  )}
                  
                  {Object.keys(frame.scope).length === 0 && !frame.thisBinding ? (
                    <div className="text-[10px] text-neutral-600 italic py-1">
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
                           valColor = 'text-emerald-400/70';
                        }
                        else if (typeof value === 'number') {
                           displayValue = String(value);
                           valColor = 'text-orange-400/80';
                        }
                        else {
                           displayValue = String(value);
                        }
                      } catch (e) {
                        displayValue = '[Unknown]';
                      }
                      
                      return (
                        <div key={key} className="flex justify-between items-center text-[10px] font-mono leading-tight">
                          <span className="text-blue-400 font-medium">{key}</span>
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
                    <div className="h-px w-full bg-neutral-200 dark:bg-[#222222] my-0.5" />
                    <div className="flex justify-between items-center px-1.5 pb-0.5">
                      <span className="text-[9px] text-neutral-500 uppercase tracking-wider">Outer Env</span>
                      <span className="text-[9px] font-mono text-neutral-400">{outerName}</span>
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
