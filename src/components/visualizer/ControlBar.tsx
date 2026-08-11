'use client';

import React from 'react';
import { Play, StepForward, StepBack, RotateCcw, Activity } from 'lucide-react';

interface ControlBarProps {
  isRunning: boolean;
  virtualTime?: number;
  canStepBackward?: boolean;
  canStepForward?: boolean;
  onRun: () => void;
  onDebug?: () => void;
  onStep?: () => void;
  onPrevStep?: () => void;
  onReset: () => void;
}

export default function ControlBar({ isRunning, virtualTime, canStepBackward, canStepForward, onRun, onDebug, onStep, onPrevStep, onReset }: ControlBarProps) {
  return (
    <div className="flex items-center space-x-1.5 md:space-x-3 p-1.5 md:p-2 bg-[#0a0a0a] border border-[#222222] rounded-md overflow-x-auto w-full md:w-auto hide-scrollbar">
      {virtualTime !== undefined && (
        <div className="hidden lg:flex items-center space-x-2 px-3 py-1.5 bg-[#111111] border border-[#222222] rounded-md text-emerald-400 font-mono text-xs">
           <Activity size={14} />
           <span>{virtualTime}ms</span>
        </div>
      )}
      <button
        onClick={onRun}
        disabled={isRunning}
        className="flex items-center space-x-1.5 md:space-x-2 px-3 md:px-4 py-1.5 bg-emerald-600 text-white font-medium text-xs md:text-sm rounded cursor-pointer hover:bg-emerald-500 hover:scale-[1.02] active:scale-[0.98] transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 whitespace-nowrap"
      >
        <Play size={14} className="md:w-4 md:h-4" fill="currentColor" />
        <span>Run</span>
      </button>

      {onDebug && (
        <button
          onClick={onDebug}
          disabled={isRunning}
          className="flex items-center space-x-1.5 md:space-x-2 px-3 md:px-4 py-1.5 bg-white text-black font-medium text-xs md:text-sm rounded cursor-pointer hover:bg-neutral-200 hover:scale-[1.02] active:scale-[0.98] transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 whitespace-nowrap"
        >
          <Activity size={14} className="md:w-4 md:h-4" />
          <span>Debug</span>
        </button>
      )}

      {onPrevStep && (
        <button
          onClick={onPrevStep}
          disabled={!canStepBackward}
          className="flex items-center space-x-1.5 md:space-x-2 px-3 md:px-4 py-1.5 bg-[#111111] border border-[#222222] text-white font-medium text-xs md:text-sm rounded cursor-pointer hover:bg-[#222222] hover:scale-[1.02] active:scale-[0.98] transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 whitespace-nowrap"
        >
          <StepBack size={14} className="md:w-4 md:h-4" />
          <span className="hidden sm:inline">Prev</span>
        </button>
      )}

      {onStep && (
        <button
          onClick={onStep}
          disabled={canStepForward === false}
          className="flex items-center space-x-1.5 md:space-x-2 px-3 md:px-4 py-1.5 bg-[#111111] border border-[#222222] text-white font-medium text-xs md:text-sm rounded cursor-pointer hover:bg-[#222222] hover:scale-[1.02] active:scale-[0.98] transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 whitespace-nowrap"
        >
          <StepForward size={14} className="md:w-4 md:h-4" />
          <span className="hidden sm:inline">Step</span>
        </button>
      )}

      <button
        onClick={onReset}
        className="flex items-center space-x-1.5 md:space-x-2 px-3 md:px-4 py-1.5 bg-transparent text-[#888888] hover:text-white font-medium text-xs md:text-sm rounded cursor-pointer hover:scale-[1.02] active:scale-[0.98] transition-all duration-150 whitespace-nowrap"
      >
        <RotateCcw size={14} className="md:w-4 md:h-4" />
        <span className="hidden sm:inline">Reset</span>
      </button>
    </div>
  );
}

