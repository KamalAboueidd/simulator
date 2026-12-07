'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HeapObject, Environment } from '@/types/engine';

interface MemoryHeapVisualizerProps {
  memoryHeap: HeapObject[];
  environments?: Environment[];
}

export default function MemoryHeapVisualizer({ memoryHeap, environments = [] }: MemoryHeapVisualizerProps) {
  const [hoveredAddress, setHoveredAddress] = useState<string | null>(null);

  return (
    <div className="flex-1 min-h-[200px] bg-[var(--surface)] border border-[var(--border)] rounded-xl overflow-hidden flex flex-col">
      <div className="bg-[var(--surface)] px-4 py-[14px] border-b border-[var(--border)] shrink-0">
        <h3 className="text-[15px] font-bold tracking-normal text-[var(--text)]">Memory Heap & Environments</h3>
      </div>
      <div className="flex-1 p-4 overflow-y-auto min-h-0">
        
        {/* Environments Section */}
        {environments.length > 0 && (
          <div className="mb-4">
            <h4 className="text-xs font-bold text-[var(--text-muted)] uppercase mb-2">Lexical Environments</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <AnimatePresence mode="popLayout">
                {environments.map((env) => (
                  <motion.div
                    key={env.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="p-3 bg-[var(--surface-2)] border border-[var(--border)] rounded-lg"
                  >
                    <div className="flex justify-between items-center mb-1 border-b border-[var(--border)] pb-1">
                      <span className="text-xs font-mono font-bold text-[var(--text)]">{env.id === environments[0]?.id ? 'Global' : `Env: ${env.id.split('-')[1]}`}</span>
                      {env.outerEnvironmentId && (
                        <span className="text-xs text-[var(--text-muted)] font-mono">Outer: {env.outerEnvironmentId === environments[0]?.id ? 'Global' : env.outerEnvironmentId.split('-')[1]}</span>
                      )}
                    </div>
                    {Object.keys(env.variables).length === 0 ? (
                      <div className="text-xs text-[var(--text-muted)] font-medium">Empty</div>
                    ) : (
                      <div className="space-y-0.5 mt-1">
                        {Object.entries(env.variables).map(([k, v]) => {
                           let displayVal = 'undefined';
                           let address = null;
                           if (v && v.__isEngineObject) {
                              displayVal = v.address || '[HeapObj]';
                              address = v.address;
                           } else if (typeof v === 'function') {
                              displayVal = '[Function]';
                           } else if (typeof v === 'object' && v !== null) {
                              displayVal = '[Object]';
                           } else {
                              displayVal = String(v);
                           }
                           const isHovered = hoveredAddress && address === hoveredAddress;
                           return (
                             <div 
                               key={k} 
                               className={`flex justify-between text-xs font-mono px-1 py-0.5 rounded ${isHovered ? 'bg-[var(--surface)] border border-[var(--accent)]' : ''}`}
                               onMouseEnter={() => address && setHoveredAddress(address)}
                               onMouseLeave={() => setHoveredAddress(null)}
                             >
                               <span className="text-[var(--text)] font-semibold">{k}</span>
                               <span className="truncate ml-2 text-[var(--text-muted)] font-medium" title={displayVal}>{displayVal}</span>
                             </div>
                           )
                        })}
                      </div>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        )}

        {/* Heap Section */}
        <div>
          <h4 className="text-xs font-bold text-[var(--text-muted)] uppercase mb-2">Allocated Objects</h4>
          <AnimatePresence mode="popLayout">
            {memoryHeap.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-[10px] text-neutral-400 dark:text-[#888] italic text-center py-2"
              >
                Heap is empty
              </motion.div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {memoryHeap.map((item) => {
                  const isHovered = hoveredAddress === item.address;
                  return (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    onMouseEnter={() => setHoveredAddress(item.address)}
                    onMouseLeave={() => setHoveredAddress(null)}
                    className={`p-3 rounded-lg bg-[var(--surface-2)] ${isHovered ? 'border-2 border-[var(--accent)]' : 'border border-[var(--border)]'}`}
                  >
                    <div className="flex items-center justify-between mb-2 border-b border-[var(--border)] pb-1">
                      <span className="text-xs font-mono font-bold text-[var(--text)]">
                        {item.address}
                      </span>
                      <span className="text-xs font-semibold uppercase text-[var(--text-muted)]">{item.type}</span>
                    </div>
                    
                    <div className="text-xs text-[var(--text-muted)] font-mono break-all">
                      {item.type === 'function' ? (
                        <div className="flex flex-col gap-1">
                          <span className="text-[var(--text)] font-semibold">ƒ()</span>
                          {item.value?.closureEnvId && (
                            <div className="flex items-center gap-1 mt-1 p-1.5 border border-[var(--border)] rounded bg-[var(--surface)]">
                              <span className="text-xs text-[var(--text-muted)]">[[Environment]] →</span>
                              <span className="text-xs font-bold text-[var(--text)]">{item.value.closureEnvId === environments[0]?.id ? 'Global' : item.value.closureEnvId.split('-')[1]}</span>
                            </div>
                          )}
                        </div>
                      ) : item.type === 'array' ? (
                        <div className="text-[var(--text)]">
                          [ {Array.isArray(item.value) ? item.value.map(v => {
                            if (v && v.__isEngineObject) return v.address;
                            if (typeof v === 'string') return `"${v}"`;
                            return String(v);
                          }).join(', ') : ''} ]
                        </div>
                      ) : (
                        <div className="space-y-0.5">
                          {item.value && typeof item.value === 'object' && Object.keys(item.value).length > 0 ? (
                             Object.entries(item.value).map(([k, v]: [string, any]) => {
                               let val = 'undefined';
                               let refAddr = null;
                               if (v && v.__isEngineObject) {
                                 val = v.address;
                                 refAddr = v.address;
                               }
                               else if (typeof v === 'string') val = `"${v}"`;
                               else val = String(v);
                               
                               const isRefHovered = hoveredAddress === refAddr;
                               return (
                                 <div 
                                   key={k} 
                                   className={`flex justify-between px-1 py-0.5 rounded ${isRefHovered ? 'bg-[var(--surface)] border border-[var(--accent)]' : ''}`}
                                   onMouseEnter={(e) => {
                                     if (refAddr) {
                                       e.stopPropagation();
                                       setHoveredAddress(refAddr);
                                     }
                                   }}
                                   onMouseLeave={(e) => {
                                     if (refAddr) {
                                       e.stopPropagation();
                                       setHoveredAddress(item.address);
                                     }
                                   }}
                                 >
                                   <span className="text-[var(--text)] font-semibold">{k}:</span>
                                   <span className="truncate ml-2 text-[var(--text-muted)] font-medium" title={val}>{val}</span>
                                 </div>
                               )
                             })
                          ) : (
                             <span className="text-[var(--text-muted)] font-medium px-1">Empty Object</span>
                          )}
                        </div>
                      )}
                    </div>
                  </motion.div>
                )})}
              </div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
