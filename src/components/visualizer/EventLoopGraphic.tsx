import React, { useEffect, useState } from 'react';
import { EventLoopState, RuntimeEvent } from '@/types/engine';
import { motion, AnimatePresence } from 'framer-motion';

interface EventLoopGraphicProps {
  eventLoopState: EventLoopState;
  currentEvent: RuntimeEvent | null;
  callStack?: any[];
}

export default function EventLoopGraphic({ eventLoopState, currentEvent, callStack }: EventLoopGraphicProps) {
  const status = eventLoopState;

  const isActive = status !== 'IDLE' && status !== 'COMPLETED';
  const isComplete = status === 'COMPLETED';

  let statusText = 'Event\nLoop';
  if (status === 'CHECKING_MICROTASKS') statusText = 'Checking\nMicrotasks';
  else if (status === 'PICKING_MICROTASK') statusText = 'Picking\nMicrotask';
  else if (status === 'CHECKING_TASKS') statusText = 'Checking\nTasks';
  else if (status === 'PICKING_TASK') statusText = 'Picking\nMacrotask';
  else if (status === 'EXECUTING_MICROTASK') statusText = 'Running\nMicrotask';
  else if (status === 'EXECUTING_MACROTASK') statusText = 'Running\nTask';
  else if (status === 'COMPLETED') statusText = 'Execution\nComplete';

  // Determine active flow paths based on state and current event
  const isMicrotaskCheck = status === 'CHECKING_MICROTASKS' || status === 'PICKING_MICROTASK';
  const isTaskCheck = status === 'CHECKING_TASKS' || status === 'PICKING_TASK';
  
  const isExecuting = status === 'EXECUTING_MICROTASK' || status === 'EXECUTING_MACROTASK';
  
  const isWebAPIComplete = currentEvent?.type === 'WEB_API_COMPLETED' || currentEvent?.type === 'TASK_ENQUEUED';
  const isMicrotaskEnqueue = currentEvent?.type === 'MICROTASK_ENQUEUED';
  const isWebAPIRegister = currentEvent?.type === 'WEB_API_REGISTERED';
  const isCallStackPush = currentEvent?.type === 'CALL_STACK_PUSH';

  return (
    <div className="relative w-full h-[300px] flex items-center justify-center p-2 mt-4 overflow-hidden">
      
      {/* BACKGROUND SVG ARROWS */}
      <svg viewBox="0 0 180 300" className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
         {/* Call Stack to Event Loop (Execution) */}
         <path d="M 90 70 L 90 110" stroke="currentColor" strokeWidth="2" fill="none" className="text-neutral-200 dark:text-[#333] stroke-dasharray-4" />
         
         {/* Call Stack to Microtasks (Enqueue) */}
         <path d="M 80 70 C 40 90, 40 180, 50 200" stroke="currentColor" strokeWidth="2" fill="none" className={isMicrotaskEnqueue ? 'text-purple-500 transition-colors duration-300' : 'text-neutral-200 dark:text-[#333] transition-colors duration-300'} />
         {isMicrotaskEnqueue && (
           <circle cx="50" cy="200" r="4" fill="#a855f7">
             <animateMotion dur="0.5s" path="M 80 70 C 40 90, 40 180, 50 200" />
           </circle>
         )}

         {/* Call Stack to Web APIs (Register) */}
         <path d="M 100 70 C 140 90, 160 180, 150 240" stroke="currentColor" strokeWidth="2" fill="none" className={isWebAPIRegister ? 'text-amber-500 transition-colors duration-300' : 'text-neutral-200 dark:text-[#333] transition-colors duration-300'} />
         {isWebAPIRegister && (
           <circle cx="150" cy="240" r="4" fill="#f59e0b">
             <animateMotion dur="0.5s" path="M 100 70 C 140 90, 160 180, 150 240" />
           </circle>
         )}

         {/* Web APIs to Task Queue (Complete) */}
         <path d="M 150 240 C 130 250, 130 210, 130 200" stroke="currentColor" strokeWidth="2" fill="none" className={isWebAPIComplete ? 'text-orange-500 transition-colors duration-300' : 'text-neutral-200 dark:text-[#333] transition-colors duration-300'} />
         {isWebAPIComplete && (
           <circle cx="130" cy="200" r="4" fill="#f97316">
             <animateMotion dur="0.5s" path="M 150 240 C 130 250, 130 210, 130 200" />
           </circle>
         )}

         {/* Microtasks to Event Loop */}
         <path d="M 50 200 C 60 160, 70 150, 90 150" stroke="currentColor" strokeWidth="2" fill="none" className={isMicrotaskCheck ? 'text-purple-500 transition-colors duration-300' : 'text-neutral-200 dark:text-[#333] transition-colors duration-300'} />
         {status === 'PICKING_MICROTASK' && (
           <circle cx="90" cy="150" r="4" fill="#a855f7">
             <animateMotion dur="0.5s" path="M 50 200 C 60 160, 70 150, 90 150" />
           </circle>
         )}

         {/* Task Queue to Event Loop */}
         <path d="M 130 200 C 120 160, 110 150, 90 150" stroke="currentColor" strokeWidth="2" fill="none" className={isTaskCheck ? 'text-orange-500 transition-colors duration-300' : 'text-neutral-200 dark:text-[#333] transition-colors duration-300'} />
         {status === 'PICKING_TASK' && (
           <circle cx="90" cy="150" r="4" fill="#f97316">
             <animateMotion dur="0.5s" path="M 130 200 C 120 160, 110 150, 90 150" />
           </circle>
         )}

         {/* Event Loop to Call Stack */}
         <path d="M 90 110 L 90 70" stroke="currentColor" strokeWidth="2" fill="none" className={isExecuting || isCallStackPush ? 'text-blue-500 transition-colors duration-300' : 'text-neutral-200 dark:text-[#333] transition-colors duration-300'} />
         {(isExecuting || isCallStackPush) && (
           <circle cx="90" cy="70" r="4" fill="#3b82f6">
             <animateMotion dur="0.5s" path="M 90 110 L 90 70" />
           </circle>
         )}
      </svg>

      <div className="relative w-full h-full flex flex-col items-center justify-between z-10 py-4">
         {/* Call Stack Visual Container */}
         <div className="relative flex flex-col items-center -mt-2">
            {/* The Stack Bucket */}
            <div className={`relative w-24 h-[72px] border-b-2 border-x-2 rounded-b-xl flex flex-col justify-end p-1 overflow-hidden transition-colors duration-300 ${
              isCallStackPush || isExecuting 
                ? 'border-blue-500 bg-blue-500/5 shadow-[0_0_15px_rgba(59,130,246,0.3)]' 
                : 'border-neutral-300 dark:border-[#333] bg-white/50 dark:bg-[#111]/50'
            }`}>
              {/* Stack Items */}
              <div className="flex flex-col-reverse gap-1 w-full relative z-10">
                <AnimatePresence mode="popLayout">
                  {callStack?.map((frame, index) => (
                    <motion.div
                      key={frame.id}
                      initial={{ opacity: 0, y: -20, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -20, scale: 0.9 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                      className={`w-full px-1 py-0.5 rounded-[4px] text-[8px] font-bold tracking-wide truncate text-center shadow-sm border ${
                        index === callStack.length - 1 // Top of stack
                          ? 'bg-blue-100 dark:bg-blue-900/50 border-blue-400 text-blue-700 dark:text-blue-300'
                          : 'bg-neutral-100 dark:bg-[#222] border-neutral-300 dark:border-[#444] text-neutral-600 dark:text-neutral-400'
                      }`}
                    >
                      {frame.functionName}
                    </motion.div>
                  ))}
                </AnimatePresence>
                {/* Empty State / Label */}
                {(!callStack || callStack.length === 0) && (
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <span className="text-[9px] font-bold tracking-widest text-neutral-400/80 dark:text-neutral-600/80">
                      CALL STACK
                    </span>
                  </div>
                )}
              </div>
            </div>
         </div>

         {/* Event Loop Node */}
         <div className="relative w-20 h-20 flex items-center justify-center mt-2 mb-6">
           {/* Dashed spinning border */}
           <div 
             className={isActive ? 'absolute inset-0 border-[3px] border-dashed rounded-full transition-colors duration-300 border-emerald-500' : isComplete ? 'absolute inset-0 border-[3px] border-dashed rounded-full transition-colors duration-300 border-neutral-500' : 'absolute inset-0 border-[3px] border-dashed rounded-full transition-colors duration-300 border-emerald-500/30'}
             style={{ animation: isActive ? 'spin 2s linear infinite' : 'spin 8s linear infinite' }}
           />
           
           {isActive && (
             <motion.div 
               className="absolute inset-0 rounded-full bg-emerald-500/10 z-0"
               animate={{ scale: [1, 1.1, 1] }}
               transition={{ repeat: Infinity, duration: 1 }}
             />
           )}

           <div className="absolute inset-1 rounded-full bg-white dark:bg-[#0a0a0a] z-0 flex items-center justify-center shadow-inner border border-neutral-100 dark:border-transparent">
              <span className={isActive ? 'text-[8.5px] font-bold capitalize text-center z-10 transition-colors leading-tight text-emerald-600 dark:text-emerald-400' : isComplete ? 'text-[8.5px] font-bold capitalize text-center z-10 transition-colors leading-tight text-neutral-400 dark:text-neutral-500' : 'text-[8.5px] font-bold capitalize text-center z-10 transition-colors leading-tight text-emerald-700/70 dark:text-emerald-600/70'}>
                {statusText.split('\n').map((line, i) => (
                  <React.Fragment key={i}>
                    {line}
                    {i === 0 && <br/>}
                  </React.Fragment>
                ))}
              </span>
           </div>
         </div>

         {/* Bottom Nodes: Queues */}
         <div className="flex w-full justify-around px-2 relative h-16">
            <div className={isMicrotaskCheck || isMicrotaskEnqueue ? 'px-2 py-1.5 rounded border text-[9px] font-semibold tracking-wider self-start transition-colors duration-300 bg-purple-50 dark:bg-purple-900/30 border-purple-400 text-purple-700 dark:text-purple-400 shadow-sm scale-105' : 'px-2 py-1.5 rounded border text-[9px] font-semibold tracking-wider self-start transition-colors duration-300 bg-white dark:bg-[#111] border-neutral-200 dark:border-[#333] text-neutral-500'}>
              MICROTASKS
            </div>
            
            <div className="flex flex-col items-end gap-2">
              <div className={isTaskCheck || isWebAPIComplete ? 'px-2 py-1.5 rounded border text-[9px] font-semibold tracking-wider transition-colors duration-300 bg-orange-50 dark:bg-orange-900/30 border-orange-400 text-orange-700 dark:text-orange-400 shadow-sm scale-105' : 'px-2 py-1.5 rounded border text-[9px] font-semibold tracking-wider transition-colors duration-300 bg-white dark:bg-[#111] border-neutral-200 dark:border-[#333] text-neutral-500'}>
                MACROTASKS
              </div>

              <div className={isWebAPIRegister || isWebAPIComplete ? 'px-2 py-1 rounded border text-[8px] font-semibold tracking-wider transition-colors duration-300 bg-amber-50 dark:bg-amber-900/30 border-amber-400 text-amber-700 dark:text-amber-400 shadow-sm scale-105' : 'px-2 py-1 rounded border text-[8px] font-semibold tracking-wider transition-colors duration-300 bg-white dark:bg-[#111] border-neutral-200 dark:border-[#333] text-neutral-500'}>
                WEB APIs
              </div>
            </div>
         </div>
      </div>
    </div>
  );
}
