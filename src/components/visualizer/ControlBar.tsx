'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Play, StepForward, StepBack, RotateCcw, Activity, Pause, MoreVertical } from 'lucide-react';
import { EventLoopState, RuntimeEvent } from '@/types/engine';
import { motion, AnimatePresence } from 'framer-motion';

interface ControlBarProps {
  isRunning: boolean;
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

export default function ControlBar({ isRunning, virtualTime, canStepBackward, canStepForward, hasHistory, eventLoopState, currentEvent, onRun, onPause, onResume, onDebug, onStep, onPrevStep, onReset }: ControlBarProps) {
  return (
    <div className="flex items-center space-x-1.5 md:space-x-3 p-1.5 md:p-2 bg-transparent rounded-md overflow-visible w-auto">
      
      {/* DESKTOP CURRENT EXECUTION INDICATOR */}
      <div className="hidden sm:flex items-center space-x-2 md:space-x-3 px-2 md:px-3 py-1 bg-white/50 dark:bg-black/20 border border-neutral-200/50 dark:border-neutral-800/50 rounded-md shadow-sm shrink-0">
         <div className="flex flex-col justify-center">
            <span className="text-[8px] uppercase tracking-wider text-neutral-400 font-bold mb-0.5 leading-none">Current Execution</span>
            <div className="flex items-center space-x-1.5">
               <span className={`w-1.5 h-1.5 rounded-full ${isRunning ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`} />
               <AnimatePresence mode="popLayout">
                 <motion.span
                   key={currentEvent?.id || 'idle'}
                   initial={{ opacity: 0, y: -5 }}
                   animate={{ opacity: 1, y: 0 }}
                   exit={{ opacity: 0, y: 5 }}
                   className="text-[10px] md:text-[11px] font-semibold text-neutral-700 dark:text-neutral-300 truncate max-w-[120px] leading-none"
                 >
                   {formatEventDescription(currentEvent)}
                 </motion.span>
               </AnimatePresence>
            </div>
         </div>
         <div className="flex items-center h-[24px] space-x-2 shrink-0">
           {currentEvent?.sourceLocation && (
             <div className="flex items-center pl-2 border-l border-neutral-200 dark:border-neutral-800 h-full">
               <span className="text-[10px] text-neutral-500 font-mono">Ln {currentEvent.sourceLocation.line}</span>
             </div>
           )}
           {virtualTime !== undefined && (
             <div className="flex items-center pl-2 border-l border-neutral-200 dark:border-neutral-800 h-full">
               <span className="text-[10px] md:text-[11px] text-emerald-600 dark:text-emerald-400 font-mono font-bold">{virtualTime}ms</span>
             </div>
           )}
         </div>
      </div>
      {!isRunning && hasHistory && canStepForward ? (
        <button
          onClick={onResume}
          className="flex items-center space-x-1 md:space-x-1.5 px-2.5 md:px-3 py-1 bg-emerald-600 text-white font-medium text-[10px] md:text-xs rounded cursor-pointer hover:bg-emerald-500 hover:scale-[1.02] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shadow-sm"
        >
          <Play size={12} className="md:w-3.5 md:h-3.5" fill="currentColor" />
          <span>Resume</span>
        </button>
      ) : isRunning ? (
        <button
          onClick={onPause}
          className="flex items-center space-x-1 md:space-x-1.5 px-2.5 md:px-3 py-1 bg-amber-500 text-white font-medium text-[10px] md:text-xs rounded cursor-pointer hover:bg-amber-400 hover:scale-[1.02] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shadow-sm"
        >
          <Pause size={12} className="md:w-3.5 md:h-3.5" fill="currentColor" />
          <span>Pause</span>
        </button>
      ) : (
        <button
          onClick={onRun}
          disabled={isRunning}
          className="flex items-center space-x-1 md:space-x-1.5 px-2.5 md:px-3 py-1 bg-emerald-600 text-white font-medium text-[10px] md:text-xs rounded cursor-pointer hover:bg-emerald-500 hover:scale-[1.02] active:scale-[0.98] transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 whitespace-nowrap shadow-sm"
        >
          <Play size={12} className="md:w-3.5 md:h-3.5" fill="currentColor" />
          <span>Run</span>
        </button>
      )}

      {onDebug && (
        <button
          onClick={onDebug}
          disabled={isRunning}
          className="flex items-center space-x-1 md:space-x-1.5 px-2.5 md:px-3 py-1 bg-white dark:bg-white text-neutral-900 dark:text-black border border-neutral-200 dark:border-transparent font-medium text-[10px] md:text-xs rounded cursor-pointer hover:bg-neutral-100 dark:hover:bg-neutral-200 hover:scale-[1.02] active:scale-[0.98] transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 whitespace-nowrap shadow-sm"
        >
          <Activity size={12} className="md:w-3.5 md:h-3.5" />
          <span>Debug</span>
        </button>
      )}

      {/* DESKTOP EXTRA BUTTONS */}
      <div className="hidden sm:flex items-center space-x-1.5 md:space-x-3">
        {onPrevStep && (
          <button
            onClick={onPrevStep}
            disabled={!canStepBackward}
            className="flex items-center space-x-1 md:space-x-1.5 px-2.5 md:px-3 py-1 bg-white dark:bg-[#111111] border border-neutral-200 dark:border-[#222222] text-neutral-700 dark:text-white font-medium text-[10px] md:text-xs rounded cursor-pointer active:scale-[0.98] transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap shadow-sm"
          >
            <StepBack size={12} className="md:w-3.5 md:h-3.5" />
            <span className="hidden sm:inline">Prev</span>
          </button>
        )}

        {onStep && (
          <button
            onClick={onStep}
            disabled={canStepForward === false}
            className="flex items-center space-x-1 md:space-x-1.5 px-2.5 md:px-3 py-1 bg-white dark:bg-[#111111] border border-neutral-200 dark:border-[#222222] text-neutral-700 dark:text-white font-medium text-[10px] md:text-xs rounded cursor-pointer active:scale-[0.98] transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap shadow-sm"
          >
            <StepForward size={12} className="md:w-3.5 md:h-3.5" />
            <span className="hidden sm:inline">Step</span>
          </button>
        )}

        <button
          onClick={onReset}
          className="flex items-center space-x-1 md:space-x-1.5 px-2.5 md:px-3 py-1 bg-transparent text-neutral-500 dark:text-[#888888] font-medium text-[10px] md:text-xs rounded cursor-pointer active:scale-[0.98] transition-all duration-150 whitespace-nowrap"
        >
          <RotateCcw size={12} className="md:w-3.5 md:h-3.5" />
          <span className="hidden sm:inline">Reset</span>
        </button>
      </div>

      {/* MOBILE DROPDOWN (Hover Trigger) */}
      <div className="sm:hidden relative group">
        <button className="flex items-center justify-center p-1.5 text-neutral-500 transition-colors">
          <MoreVertical size={16} />
        </button>
        
        <div className="absolute right-0 top-full mt-1 w-[220px] bg-white dark:bg-[#111] border border-neutral-200 dark:border-[#333] rounded-md shadow-xl z-50 flex flex-col p-1.5 gap-1.5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
           
           {/* MOBILE CURRENT EXECUTION INDICATOR */}
           <div className="flex items-center justify-between px-2 py-1.5 bg-neutral-50 dark:bg-black/40 border border-neutral-200/50 dark:border-neutral-800/50 rounded text-xs mb-1">
             <div className="flex items-center space-x-1.5 pr-2 min-w-0">
               <span className={`w-1.5 h-1.5 shrink-0 rounded-full ${isRunning ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`} />
               <span className="font-semibold text-neutral-700 dark:text-neutral-300 truncate max-w-[100px] leading-none">
                 {formatEventDescription(currentEvent)}
               </span>
             </div>
             <div className="flex items-center space-x-2 shrink-0">
               {currentEvent?.sourceLocation && (
                 <span className="text-[10px] text-neutral-500 font-mono">L{currentEvent.sourceLocation.line}</span>
               )}
               {virtualTime !== undefined && (
                 <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-mono font-bold">{virtualTime}ms</span>
               )}
             </div>
           </div>

           {/* Mobile extra buttons */}
           {onPrevStep && (
             <button onClick={onPrevStep} disabled={!canStepBackward} className="flex items-center space-x-2 px-2 py-1.5 rounded text-xs font-medium text-neutral-700 dark:text-neutral-300 disabled:opacity-50 w-full text-left">
               <StepBack size={14} /> <span>Prev Step</span>
             </button>
           )}
           {onStep && (
             <button onClick={onStep} disabled={canStepForward === false} className="flex items-center space-x-2 px-2 py-1.5 rounded text-xs font-medium text-neutral-700 dark:text-neutral-300 disabled:opacity-50 w-full text-left">
               <StepForward size={14} /> <span>Next Step</span>
             </button>
           )}
           <div className="h-px w-full bg-neutral-200 dark:bg-neutral-800 my-0.5" />
           <button onClick={onReset} className="flex items-center space-x-2 px-2 py-1.5 rounded text-xs font-medium text-red-600 dark:text-red-400 w-full text-left">
             <RotateCcw size={14} /> <span>Reset Engine</span>
           </button>
        </div>
      </div>
    </div>
  );
}

