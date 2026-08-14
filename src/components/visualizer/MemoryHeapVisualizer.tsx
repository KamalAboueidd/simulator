'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HeapObject, Environment } from '@/types/engine';

interface MemoryHeapVisualizerProps {
  memoryHeap: HeapObject[];
  environments?: Environment[];
}

export default function MemoryHeapVisualizer({ memoryHeap, environments = [] }: MemoryHeapVisualizerProps) {
  return (
    <div className="flex-1 min-h-[250px] bg-white dark:bg-[#000000] border border-neutral-200 dark:border-[#222222] rounded-xl overflow-hidden shadow-sm flex flex-col">
      <div className="bg-neutral-100 dark:bg-[#111111] px-4 py-2 border-b border-neutral-200 dark:border-[#222222] shrink-0">
        <h3 className="text-xs font-semibold capitalize tracking-widest text-neutral-600 dark:text-neutral-400">Memory Heap & Environments</h3>
      </div>
      <div className="flex-1 p-3 overflow-y-auto min-h-0 custom-scrollbar">
        
        {/* Environments Section */}
        {environments.length > 0 && (
          <div className="mb-4">
            <h4 className="text-[10px] font-semibold text-neutral-500 dark:text-[#888] uppercase mb-2">Lexical Environments</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <AnimatePresence mode="popLayout">
                {environments.map((env) => (
                  <motion.div
                    key={env.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="p-2 bg-neutral-50 dark:bg-[#111] border border-neutral-200 dark:border-[#333] rounded-md shadow-sm"
                  >
                    <div className="flex justify-between items-center mb-1 border-b border-neutral-200 dark:border-[#222] pb-1">
                      <span className="text-[10px] font-mono font-bold text-emerald-600 dark:text-emerald-500">{env.id === environments[0]?.id ? 'Global' : `Env: ${env.id.split('-')[1]}`}</span>
                      {env.outerEnvironmentId && (
                        <span className="text-[9px] text-neutral-400 font-mono">Outer: {env.outerEnvironmentId === environments[0]?.id ? 'Global' : env.outerEnvironmentId.split('-')[1]}</span>
                      )}
                    </div>
                    {Object.keys(env.variables).length === 0 ? (
                      <div className="text-[9px] text-neutral-400 italic">Empty</div>
                    ) : (
                      <div className="space-y-0.5">
                        {Object.entries(env.variables).map(([k, v]) => {
                           let displayVal = 'undefined';
                           if (v && v.__isEngineObject) {
                              displayVal = v.address || '[HeapObj]';
                           } else if (typeof v === 'function') {
                              displayVal = '[Function]';
                           } else if (typeof v === 'object' && v !== null) {
                              displayVal = '[Object]';
                           } else {
                              displayVal = String(v);
                           }
                           return (
                             <div key={k} className="flex justify-between text-[10px] font-mono">
                               <span className="text-emerald-600 dark:text-emerald-400">{k}</span>
                               <span className="text-neutral-500 truncate ml-2" title={displayVal}>{displayVal}</span>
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
          <h4 className="text-[10px] font-semibold text-neutral-500 dark:text-[#888] uppercase mb-2">Allocated Objects</h4>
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
                {memoryHeap.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="p-2 bg-neutral-50 dark:bg-[#111111] border border-neutral-200 dark:border-[#222222] rounded-md shadow-sm"
                  >
                    <div className="flex items-center justify-between mb-2 border-b border-neutral-200 dark:border-[#222] pb-1">
                      <span className="text-[10px] font-mono font-bold text-neutral-700 dark:text-[#ccc]">
                        {item.address}
                      </span>
                      <span className="text-[9px] uppercase text-neutral-400 dark:text-[#888] tracking-wider">{item.type}</span>
                    </div>
                    
                    <div className="text-[10px] text-neutral-600 dark:text-[#aaa] font-mono break-all">
                      {item.type === 'function' ? (
                        <div className="flex flex-col gap-1">
                          <span className="text-emerald-600 dark:text-emerald-400 italic">ƒ()</span>
                          {item.value?.closureEnvId && (
                            <div className="flex items-center gap-1 mt-1 p-1 bg-white dark:bg-[#000] border border-neutral-200 dark:border-[#333] rounded">
                              <span className="text-[9px] text-neutral-400">[[Environment]] →</span>
                              <span className="text-[9px] font-bold text-emerald-500">{item.value.closureEnvId === environments[0]?.id ? 'Global' : item.value.closureEnvId.split('-')[1]}</span>
                            </div>
                          )}
                        </div>
                      ) : item.type === 'array' ? (
                        <div>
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
                               if (v && v.__isEngineObject) val = v.address;
                               else if (typeof v === 'string') val = `"${v}"`;
                               else val = String(v);
                               return (
                                 <div key={k} className="flex justify-between">
                                   <span className="text-neutral-500">{k}:</span>
                                   <span className="text-neutral-700 dark:text-[#ccc] truncate ml-2" title={val}>{val}</span>
                                 </div>
                               )
                             })
                          ) : (
                             <span className="italic text-neutral-400">Empty Object</span>
                          )}
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
