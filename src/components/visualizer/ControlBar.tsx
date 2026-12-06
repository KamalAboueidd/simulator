'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Play, StepForward, StepBack, RotateCcw, Activity, Pause, MoreVertical } from 'lucide-react';
import { EventLoopState, RuntimeEvent } from '@/types/engine';
import { motion, AnimatePresence } from 'framer-motion';

interface ControlBarProps {
  isRunning: boolean;
  hasCode?: boolean;
  virtualTime?: number;
  canStepBackward?: boolean;
  canStepForward?: boolean;
  hasHistory?: boolean;
  eventLoopState?: EventLoopState;
  currentEvent?: RuntimeEvent | null;
  onRun: () => void;
  onPause?: () => void;
  onResume?: () => void;
  onDebug?: () => void;
  onStep?: () => void;
  onPrevStep?: () => void;
  onReset: () => void;
}

function formatEventDescription(event: RuntimeEvent | null | undefined): string {
  if (!event) return 'Idle';
  switch (event.type) {
    case 'INIT': return 'Initializing';
    case 'COMPLETE': return 'Finished';
    case 'CONSOLE_OUTPUT': return 'Console Output';
    case 'WEB_API_REGISTERED': return 'Timer Registered';
    case 'WEB_API_COMPLETED': return 'Timer Completed';
    case 'MICROTASK_ENQUEUED': return 'Promise Callback Queued';
    case 'MICROTASK_STARTED': return 'Microtask Picked';
    case 'MICROTASK_COMPLETED': return 'Microtask Finished';
    case 'TASK_ENQUEUED': return 'Task Queued';
    case 'TASK_STARTED': return 'Task Picked';
    case 'TASK_COMPLETED': return 'Task Finished';
    case 'EVENT_LOOP_CHECK': return 'Event Loop Check';
    case 'EVENT_LOOP_PICK_MICROTASK': return 'Microtask Picked';
    case 'EVENT_LOOP_PICK_TASK': return 'Task Picked';
    case 'CALL_STACK_PUSH': return 'Function Call';
    case 'CALL_STACK_POP': return 'Function Return';
    case 'EXECUTION_CONTEXT_CREATED': return 'Context Created';
    case 'EXECUTION_CONTEXT_DESTROYED': return 'Context Destroyed';
    case 'HEAP_ALLOCATE': return 'Heap Allocation';
    case 'HEAP_UPDATE': return 'Object Mutated';
    case 'VARIABLE_DECLARED': return 'Var Declared';
    case 'VARIABLE_UPDATED': return 'Var Updated';
    case 'FUNCTION_CALL': return 'Function Call';
    case 'FUNCTION_RETURN': return 'Function Return';
    case 'RUNTIME_ERROR': return 'Runtime Error';
    case 'STEP': return 'Execution Step';
    default: return event.type;
  }
}

export default function ControlBar({ isRunning, hasCode = true, virtualTime, canStepBackward, canStepForward, hasHistory, eventLoopState, currentEvent, onRun, onPause, onResume, onDebug, onStep, onPrevStep, onReset }: ControlBarProps) {
  const primaryBtnClass =
    'flex items-center space-x-1.5 h-7 px-2.5 text-xs sm:h-8 sm:px-3 sm:text-sm bg-[var(--accent)] text-[var(--on-accent)] font-bold rounded-lg cursor-pointer disabled:opacity-40 disabled:pointer-events-none whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[var(--accent)] focus-visible:outline-offset-2';
  const secondaryBtnClass =
    'flex items-center space-x-1.5 h-7 px-2.5 text-xs sm:h-8 sm:px-3 sm:text-sm bg-transparent border border-[var(--border)] text-[var(--text)] font-semibold rounded-lg cursor-pointer hover:bg-[var(--surface-2)] disabled:opacity-40 disabled:pointer-events-none whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[var(--accent)] focus-visible:outline-offset-2';

  return (
    <div className="flex items-center space-x-2 p-1 bg-transparent overflow-visible w-full">
      
      {/* DESKTOP CURRENT EXECUTION INDICATOR */}
      <div className="hidden sm:flex items-center space-x-3 mr-auto shrink-0">
         <div className="flex flex-col justify-center">
            <span className="text-[11px] uppercase text-[var(--text-muted)] font-semibold mb-0.5 leading-none">Current Execution</span>
            <div className="flex items-center space-x-1.5">
               <span className={`w-2 h-2 rounded-full ${isRunning ? 'bg-[var(--accent)]' : 'bg-[var(--text-muted)]'}`} />
               <AnimatePresence mode="popLayout">
                 <motion.span
                   key={currentEvent?.id || 'idle'}
                   initial={{ opacity: 0, y: -5 }}
                   animate={{ opacity: 1, y: 0 }}
                   exit={{ opacity: 0, y: 5 }}
                   className="text-xs font-bold text-[var(--text)] truncate max-w-[140px] leading-none"
                 >
                   {formatEventDescription(currentEvent)}
                 </motion.span>
               </AnimatePresence>
            </div>
         </div>
         <div className="flex items-center h-[24px] space-x-2 shrink-0">
           {currentEvent?.sourceLocation && (
             <div className="flex items-center pl-2 border-l border-[var(--border)] h-full">
               <span className="text-xs text-[var(--text-muted)] font-mono font-medium">Ln {currentEvent.sourceLocation.line}</span>
             </div>
           )}
           {virtualTime !== undefined && (
             <div className="flex items-center pl-2 border-l border-[var(--border)] h-full">
               <span className="text-xs text-[var(--accent)] font-mono font-bold">{virtualTime}ms</span>
             </div>
           )}
         </div>
      </div>
      {!isRunning && hasHistory && canStepForward ? (
        <button onClick={onResume} className={primaryBtnClass}>
          <Play size={14} fill="currentColor" />
          <span>Resume</span>
        </button>
      ) : isRunning ? (
        <button onClick={onPause} className={primaryBtnClass}>
          <Pause size={14} fill="currentColor" />
          <span>Pause</span>
        </button>
      ) : (
        <button onClick={onRun} disabled={isRunning || !hasCode} className={primaryBtnClass}>
          <Play size={14} fill="currentColor" />
          <span>Run</span>
        </button>
      )}

      {onDebug && (
        <button onClick={onDebug} disabled={isRunning || !hasCode} className={secondaryBtnClass}>
          <Activity size={14} />
          <span>Debug</span>
        </button>
      )}

      {/* DESKTOP EXTRA BUTTONS */}
      <div className="hidden sm:flex items-center space-x-2">
        {onPrevStep && (
          <button onClick={onPrevStep} disabled={!canStepBackward} className={secondaryBtnClass}>
            <StepBack size={14} />
            <span className="hidden sm:inline">Prev</span>
          </button>
        )}

        {onStep && (
          <button onClick={onStep} disabled={canStepForward === false} className={secondaryBtnClass}>
            <StepForward size={14} />
            <span className="hidden sm:inline">Step</span>
          </button>
        )}

        <button onClick={onReset} className={secondaryBtnClass}>
          <RotateCcw size={14} />
          <span className="hidden sm:inline">Reset</span>
        </button>
      </div>

      {/* MOBILE DROPDOWN (Hover Trigger) */}
      <div className="sm:hidden relative group ml-auto">
        <button className="flex items-center justify-center p-1.5 text-[var(--text-muted)]">
          <MoreVertical size={18} />
        </button>
        
        <div className="absolute right-0 top-full mt-1 w-[220px] bg-[var(--surface)] border border-[var(--border)] rounded-lg z-50 flex flex-col p-2 gap-1.5 opacity-0 invisible group-hover:opacity-100 group-hover:visible">
           
           {/* MOBILE CURRENT EXECUTION INDICATOR */}
           <div className="flex items-center justify-between px-2 py-1.5 bg-[var(--surface-2)] border border-[var(--border)] rounded text-xs mb-1">
             <div className="flex items-center space-x-1.5 pr-2 min-w-0">
               <span className={`w-2 h-2 shrink-0 rounded-full ${isRunning ? 'bg-[var(--accent)]' : 'bg-[var(--text-muted)]'}`} />
               <span className="font-bold text-[var(--text)] truncate max-w-[100px] leading-none">
                 {formatEventDescription(currentEvent)}
               </span>
             </div>
             <div className="flex items-center space-x-2 shrink-0">
               {currentEvent?.sourceLocation && (
                 <span className="text-xs text-[var(--text-muted)] font-mono">L{currentEvent.sourceLocation.line}</span>
               )}
               {virtualTime !== undefined && (
                 <span className="text-xs text-[var(--accent)] font-mono font-bold">{virtualTime}ms</span>
               )}
             </div>
           </div>

           {/* Mobile extra buttons */}
           {onPrevStep && (
             <button onClick={onPrevStep} disabled={!canStepBackward} className="flex items-center space-x-2 px-2 py-1.5 rounded text-sm font-semibold text-[var(--text)] hover:bg-[var(--surface-2)] disabled:opacity-40 disabled:pointer-events-none w-full text-left cursor-pointer">
               <StepBack size={14} /> <span>Prev Step</span>
             </button>
           )}
           {onStep && (
             <button onClick={onStep} disabled={canStepForward === false} className="flex items-center space-x-2 px-2 py-1.5 rounded text-sm font-semibold text-[var(--text)] hover:bg-[var(--surface-2)] disabled:opacity-40 disabled:pointer-events-none w-full text-left cursor-pointer">
               <StepForward size={14} /> <span>Next Step</span>
             </button>
           )}
           <div className="h-px w-full bg-[var(--border)] my-0.5" />
           <button onClick={onReset} className="flex items-center space-x-2 px-2 py-1.5 rounded text-sm font-semibold text-[var(--text)] hover:bg-[var(--surface-2)] w-full text-left cursor-pointer">
             <RotateCcw size={14} /> <span>Reset Engine</span>
           </button>
        </div>
      </div>
    </div>
  );
}

