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
                               className={`flex justify-between text-[11px] font-mono px-1 py-0.5 rounded transition-colors ${isHovered ? 'bg-blue-100 dark:bg-blue-900/40' : ''}`}
                               onMouseEnter={() => address && setHoveredAddress(address)}
                               onMouseLeave={() => setHoveredAddress(null)}
                             >
                               <span className={isHovered ? 'text-blue-700 dark:text-blue-400 font-bold' : 'text-blue-600 dark:text-blue-400 font-medium'}>{k}</span>
                               <span className={`truncate ml-2 ${isHovered ? 'text-blue-700 dark:text-blue-300 font-bold' : 'text-neutral-500'}`} title={displayVal}>{displayVal}</span>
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
                    className={`p-2 border rounded-md shadow-sm transition-colors ${isHovered ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-400' : 'bg-neutral-50 dark:bg-[#111111] border-neutral-200 dark:border-[#222222]'}`}
                  >
                    <div className={`flex items-center justify-between mb-2 border-b pb-1 ${isHovered ? 'border-blue-200 dark:border-blue-800' : 'border-neutral-200 dark:border-[#222]'}`}>
                      <span className={`text-[10px] font-mono font-bold ${isHovered ? 'text-blue-700 dark:text-blue-400' : 'text-neutral-700 dark:text-[#ccc]'}`}>
                        {item.address}
                      </span>
                      <span className={`text-[9px] uppercase tracking-wider ${isHovered ? 'text-blue-500' : 'text-neutral-400 dark:text-[#888]'}`}>{item.type}</span>
                    </div>
                    
                    <div className="text-[10px] text-neutral-600 dark:text-[#aaa] font-mono break-all">
                      {item.type === 'function' ? (
                        <div className="flex flex-col gap-1">
                          <span className={`${isHovered ? 'text-blue-600 dark:text-blue-400' : 'text-emerald-600 dark:text-emerald-400'} italic`}>ƒ()</span>
                          {item.value?.closureEnvId && (
                            <div className={`flex items-center gap-1 mt-1 p-1 border rounded ${isHovered ? 'bg-blue-100/50 dark:bg-blue-900/30 border-blue-200 dark:border-blue-800' : 'bg-white dark:bg-[#000] border-neutral-200 dark:border-[#333]'}`}>
                              <span className="text-[9px] text-neutral-400">[[Environment]] →</span>
                              <span className={`text-[9px] font-bold ${isHovered ? 'text-blue-500' : 'text-emerald-500'}`}>{item.value.closureEnvId === environments[0]?.id ? 'Global' : item.value.closureEnvId.split('-')[1]}</span>
                            </div>
                          )}
                        </div>
                      ) : item.type === 'array' ? (
                        <div className={isHovered ? 'text-blue-700 dark:text-blue-300' : ''}>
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
                                   className={`flex justify-between px-1 py-0.5 rounded transition-colors ${isRefHovered ? 'bg-blue-100 dark:bg-blue-900/40' : ''}`}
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
                                   <span className={isRefHovered || isHovered ? 'text-blue-600 dark:text-blue-400 font-medium' : 'text-neutral-500'}>{k}:</span>
                                   <span className={`truncate ml-2 ${isRefHovered ? 'text-blue-700 dark:text-blue-300 font-bold' : (isHovered ? 'text-blue-600 dark:text-blue-300' : 'text-neutral-700 dark:text-[#ccc]')}`} title={val}>{val}</span>
                                 </div>
                               )
                             })
                          ) : (
                             <span className="italic text-neutral-400 px-1">Empty Object</span>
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
