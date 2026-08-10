'use client';

import React from 'react';
import { Play, StepForward, RotateCcw, Activity } from 'lucide-react';

interface ControlBarProps {
  isRunning: boolean;
  onRun: () => void;
  onDebug?: () => void;
  onStep: () => void;
  onReset: () => void;
}

export default function ControlBar({ isRunning, onRun, onDebug, onStep, onReset }: ControlBarProps) {
  return (
    <div className="flex items-center space-x-3 p-2 bg-[#0a0a0a] border border-[#222222] rounded-md">
      <button
        onClick={onRun}
        disabled={isRunning}
        className="flex items-center space-x-2 px-4 py-1.5 bg-emerald-600 text-white font-medium text-sm rounded cursor-pointer hover:bg-emerald-500 hover:scale-[1.02] active:scale-[0.98] transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
      >
        <Play size={16} fill="currentColor" />
        <span>Run</span>
      </button>

      {onDebug && (
        <button
          onClick={onDebug}
          disabled={isRunning}
          className="flex items-center space-x-2 px-4 py-1.5 bg-white text-black font-medium text-sm rounded cursor-pointer hover:bg-neutral-200 hover:scale-[1.02] active:scale-[0.98] transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
        >
          <Activity size={16} />
          <span>Debug</span>
        </button>
      )}

      <button
        onClick={onStep}
        disabled={!isRunning}
        className="flex items-center space-x-2 px-4 py-1.5 bg-[#111111] border border-[#222222] text-white font-medium text-sm rounded cursor-pointer hover:bg-[#222222] hover:scale-[1.02] active:scale-[0.98] transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
      >
        <StepForward size={16} />
        <span>Step</span>
      </button>

      <button
        onClick={onReset}
        className="flex items-center space-x-2 px-4 py-1.5 bg-transparent text-[#888888] hover:text-white font-medium text-sm rounded cursor-pointer hover:scale-[1.02] active:scale-[0.98] transition-all duration-150"
      >
        <RotateCcw size={16} />
        <span>Reset</span>
      </button>
    </div>
  );
}

