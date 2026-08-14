'use client';

import React from 'react';
import { Play, StepForward, StepBack, RotateCcw, Activity, Pause } from 'lucide-react';

interface ControlBarProps {
  isRunning: boolean;
  virtualTime?: number;
  canStepBackward?: boolean;
  canStepForward?: boolean;
  hasHistory?: boolean;
  onRun: () => void;
  onPause?: () => void;
  onResume?: () => void;
  onDebug?: () => void;
  onStep?: () => void;
  onPrevStep?: () => void;
  onReset: () => void;
}

export default function ControlBar({ isRunning, virtualTime, canStepBackward, canStepForward, hasHistory, onRun, onPause, onResume, onDebug, onStep, onPrevStep, onReset }: ControlBarProps) {
  return (
    <div className="flex items-center space-x-1.5 md:space-x-3 p-1.5 md:p-2 bg-transparent rounded-md overflow-x-auto w-full md:w-auto hide-scrollbar">
      {virtualTime !== undefined && (
        <div className="hidden lg:flex items-center space-x-2 px-3 py-1.5 bg-transparent rounded-md text-emerald-600 dark:text-emerald-400 font-mono text-xs">
           <Activity size={14} />
           <span>{virtualTime}ms</span>
        </div>
      )}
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

      {onPrevStep && (
        <button
          onClick={onPrevStep}
          disabled={!canStepBackward}
          className="flex items-center space-x-1 md:space-x-1.5 px-2.5 md:px-3 py-1 bg-white dark:bg-[#111111] border border-neutral-200 dark:border-[#222222] text-neutral-700 dark:text-white font-medium text-[10px] md:text-xs rounded cursor-pointer hover:bg-neutral-50 dark:hover:bg-[#222222] hover:scale-[1.02] active:scale-[0.98] transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 whitespace-nowrap shadow-sm"
        >
          <StepBack size={12} className="md:w-3.5 md:h-3.5" />
          <span className="hidden sm:inline">Prev</span>
        </button>
      )}

      {onStep && (
        <button
          onClick={onStep}
          disabled={canStepForward === false}
          className="flex items-center space-x-1 md:space-x-1.5 px-2.5 md:px-3 py-1 bg-white dark:bg-[#111111] border border-neutral-200 dark:border-[#222222] text-neutral-700 dark:text-white font-medium text-[10px] md:text-xs rounded cursor-pointer hover:bg-neutral-50 dark:hover:bg-[#222222] hover:scale-[1.02] active:scale-[0.98] transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 whitespace-nowrap shadow-sm"
        >
          <StepForward size={12} className="md:w-3.5 md:h-3.5" />
          <span className="hidden sm:inline">Step</span>
        </button>
      )}

      <button
        onClick={onReset}
        className="flex items-center space-x-1 md:space-x-1.5 px-2.5 md:px-3 py-1 bg-transparent text-neutral-500 dark:text-[#888888] hover:text-neutral-900 dark:hover:text-white font-medium text-[10px] md:text-xs rounded cursor-pointer hover:bg-neutral-200/50 dark:hover:bg-transparent hover:scale-[1.02] active:scale-[0.98] transition-all duration-150 whitespace-nowrap"
      >
        <RotateCcw size={12} className="md:w-3.5 md:h-3.5" />
        <span className="hidden sm:inline">Reset</span>
      </button>
    </div>
  );
}

