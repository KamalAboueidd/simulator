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
    <div className="flex-1 bg-[var(--surface)] border border-[var(--border)] rounded-xl overflow-hidden flex flex-col min-h-0">
      <div className="bg-[var(--surface)] px-4 py-[14px] border-b border-[var(--border)] shrink-0">
        <h3 className="text-[15px] font-bold tracking-normal text-[var(--text)]">Execution Context Stack</h3>
      </div>
      <div className="flex-1 px-4 pb-3 overflow-y-auto min-h-0 flex flex-col-reverse justify-start gap-2">
        <AnimatePresence mode="popLayout">
          {callStack.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-sm font-medium text-[var(--text-muted)] text-center py-6"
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
                className={`relative flex flex-col p-2 rounded-lg w-full shrink-0 bg-[var(--surface-2)] ${
                  isActive ? 'border-2 border-[var(--accent)]' : ''
                }`}
              >

                {/* Header */}
                <div className="flex justify-between items-center z-10">
                  <span className="text-xs font-bold text-[var(--text)]">
                    {contextName}
                  </span>
                  {isActive && (
                    <span className="text-[10px] bg-[var(--accent)] text-[var(--on-accent)] px-1.5 py-0.5 rounded-full uppercase font-bold leading-none">Active</span>
                  )}
                </div>
                <div className="flex justify-between items-center z-10">
                  <span className="text-[11px] text-[var(--text-muted)] font-mono font-medium">
                    Ln {frame.line}
                  </span>
                </div>

                {/* Divider */}
                <div className="h-px w-full my-1 bg-[var(--border)]" />

                {/* Variables */}
                <div className="flex flex-col relative z-10 gap-0.5">
                  {frame.thisBinding && (
                    <div className="flex justify-between items-center text-xs font-mono leading-tight">
                      <span className="text-[var(--text)] font-semibold">this</span>
                      <span className="text-[var(--text-muted)] font-medium">[Object]</span>
                    </div>
                  )}
                  
                  {Object.keys(frame.scope).length === 0 && !frame.thisBinding ? (
                    <div className="text-xs text-[var(--text-muted)] font-medium leading-none">
                      No local variables
                    </div>
                  ) : (
                    Object.entries(frame.scope).map(([key, value]) => {
                      let displayValue = 'undefined';
                      let valColor = 'text-[var(--text-muted)]';
                      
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
                           valColor = 'text-[var(--text)]';
                        }
                        else if (typeof value === 'number') {
                           displayValue = String(value);
                           valColor = 'text-[var(--text)]';
                        }
                        else {
                           displayValue = String(value);
                        }
                      } catch (e) {
                        displayValue = '[Unknown]';
                      }
                      
                      return (
                        <div key={key} className="flex justify-between items-center text-xs font-mono leading-tight">
                          <span className="text-[var(--text)] font-semibold">{key}</span>
                          <span className={`truncate ml-2 font-medium ${valColor}`} title={displayValue}>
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
                    <div className="h-px w-full my-2 bg-[var(--border)]" />
                    <div className="flex justify-between items-center pb-0.5 z-10">
                      <span className="text-xs text-[var(--text-muted)] uppercase font-semibold flex items-center gap-1">
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>
                        Outer Env
                      </span>
                      <span className="text-xs font-mono text-[var(--text)] font-semibold">{outerName}</span>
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
