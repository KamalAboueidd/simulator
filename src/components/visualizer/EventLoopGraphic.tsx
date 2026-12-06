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
    <div className="relative w-full h-[340px] flex items-center justify-center p-2">
      
      {/* BACKGROUND SVG ARROWS */}
      <svg viewBox="0 0 260 320" className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
         {/* Call Stack to Event Loop (Execution) */}
         <path d="M 130 88 L 130 116" stroke="var(--text-muted)" strokeWidth="2" fill="none" />
         
         {/* Call Stack to Microtasks (Enqueue) */}
         <path d="M 90 88 C 35 110, 35 200, 48 230" stroke={isMicrotaskEnqueue ? 'var(--accent)' : 'var(--text-muted)'} strokeWidth="2" fill="none" />
         {isMicrotaskEnqueue && (
           <circle cx="48" cy="230" r="4" fill="var(--accent)">
             <animateMotion dur="0.5s" path="M 90 88 C 35 110, 35 200, 48 230" />
           </circle>
         )}

         {/* Call Stack to Web APIs (Register) */}
         <path d="M 170 88 C 225 110, 235 210, 215 275" stroke={isWebAPIRegister ? 'var(--accent)' : 'var(--text-muted)'} strokeWidth="2" fill="none" />
         {isWebAPIRegister && (
           <circle cx="215" cy="275" r="4" fill="var(--accent)">
             <animateMotion dur="0.5s" path="M 170 88 C 225 110, 235 210, 215 275" />
           </circle>
         )}

         {/* Web APIs to Task Queue (Complete) */}
         <path d="M 215 275 C 205 260, 205 245, 205 235" stroke={isWebAPIComplete ? 'var(--accent)' : 'var(--text-muted)'} strokeWidth="2" fill="none" />
         {isWebAPIComplete && (
           <circle cx="205" cy="235" r="4" fill="var(--accent)">
             <animateMotion dur="0.5s" path="M 215 275 C 205 260, 205 245, 205 235" />
           </circle>
         )}

         {/* Microtasks to Event Loop */}
         <path d="M 55 230 C 65 190, 80 175, 92 170" stroke={isMicrotaskCheck ? 'var(--accent)' : 'var(--text-muted)'} strokeWidth="2" fill="none" />
         {status === 'PICKING_MICROTASK' && (
           <circle cx="92" cy="170" r="4" fill="var(--accent)">
             <animateMotion dur="0.5s" path="M 55 230 C 65 190, 80 175, 92 170" />
           </circle>
         )}

         {/* Task Queue to Event Loop */}
         <path d="M 205 230 C 195 190, 180 175, 168 170" stroke={isTaskCheck ? 'var(--accent)' : 'var(--text-muted)'} strokeWidth="2" fill="none" />
         {status === 'PICKING_TASK' && (
           <circle cx="168" cy="170" r="4" fill="var(--accent)">
             <animateMotion dur="0.5s" path="M 205 230 C 195 190, 180 175, 168 170" />
           </circle>
         )}

         {/* Event Loop to Call Stack */}
         <path d="M 130 116 L 130 88" stroke={isExecuting || isCallStackPush ? 'var(--accent)' : 'var(--text-muted)'} strokeWidth="2" fill="none" />
         {(isExecuting || isCallStackPush) && (
           <circle cx="130" cy="88" r="4" fill="var(--accent)">
             <animateMotion dur="0.5s" path="M 130 116 L 130 88" />
           </circle>
         )}
      </svg>

      <div className="relative w-full h-full flex flex-col items-center justify-between z-10 py-3">
         {/* Call Stack Visual Container */}
         <div className="relative flex flex-col items-center">
            {/* The Stack Bucket */}
            <div className={`relative w-32 h-[88px] border-b-2 border-x-2 rounded-b-xl flex flex-col justify-end p-1.5 overflow-hidden bg-[var(--surface-2)] ${
              isCallStackPush || isExecuting 
                ? 'border-[var(--accent)]' 
                : 'border-[var(--border)]'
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
                      className={`w-full px-1.5 py-0.5 rounded-[4px] text-[11px] font-bold truncate text-center ${
                        index === callStack.length - 1
                          ? 'bg-[var(--accent)] text-[var(--on-accent)] border border-[var(--accent)]'
                          : 'bg-[var(--surface)] border border-[var(--border)] text-[var(--text)]'
                      }`}
                    >
                      {frame.functionName}
                    </motion.div>
                  ))}
                </AnimatePresence>
                {/* Empty State / Label */}
                {(!callStack || callStack.length === 0) && (
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <span className="text-xs font-bold text-[var(--text)]">
                      CALL STACK
                    </span>
                  </div>
                )}
              </div>
            </div>
         </div>

         {/* Event Loop Node */}
         <div className="relative w-28 h-28 flex items-center justify-center my-2">
           <div 
             className={`absolute inset-0 border-2 rounded-full ${isActive ? 'border-[var(--accent)]' : 'border-[var(--border)]'}`}
           />

           <div className="absolute inset-1 rounded-full bg-[var(--surface)] z-0 flex items-center justify-center">
              <span className="text-sm font-bold text-center z-10 leading-tight text-[var(--text)]">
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
         <div className="flex w-full justify-between px-1 relative gap-2">
            <div className={`px-2.5 py-1.5 rounded-[6px] text-[11px] font-semibold self-start bg-[var(--surface-2)] text-[var(--text)] ${isMicrotaskCheck || isMicrotaskEnqueue ? 'border-2 border-[var(--accent)]' : ''}`}>
              MICROTASKS
            </div>
            
            <div className="flex flex-col items-end gap-2">
              <div className={`px-2.5 py-1.5 rounded-[6px] text-[11px] font-semibold bg-[var(--surface-2)] text-[var(--text)] ${isTaskCheck ? 'border-2 border-[var(--accent)]' : ''}`}>
                MACROTASKS
              </div>

              <div className={`px-2.5 py-1.5 rounded-[6px] text-[11px] font-semibold bg-[var(--surface-2)] text-[var(--text)] ${isWebAPIRegister || isWebAPIComplete ? 'border-2 border-[var(--accent)]' : ''}`}>
                WEB APIS
              </div>
            </div>
         </div>
      </div>
    </div>
  );
}
