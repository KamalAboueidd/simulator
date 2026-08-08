'use client';

import React from 'react';
import { Play, StepForward, RotateCcw } from 'lucide-react';

interface ControlBarProps {
  isRunning: boolean;
  onRun: () => void;
  onStep: () => void;
  onReset: () => void;
}

export default function ControlBar({ isRunning, onRun, onStep, onReset }: ControlBarProps) {
  return (
    <div className="flex items-center space-x-3 p-2 bg-[#0a0a0a] border border-[#222222] rounded-md">
      <button
        onClick={onRun}
        disabled={isRunning}
        className="flex items-center space-x-2 px-4 py-1.5 bg-white text-black font-medium text-sm rounded hover:bg-neutral-200 transition-colors duration-150 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <Play size={16} fill="currentColor" />
        <span>Run</span>
      </button>

      <button
        onClick={onStep}
        disabled={!isRunning}
        className="flex items-center space-x-2 px-4 py-1.5 bg-[#111111] border border-[#222222] text-white font-medium text-sm rounded hover:bg-[#222222] transition-colors duration-150 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <StepForward size={16} />
        <span>Step</span>
      </button>

      <button
        onClick={onReset}
        className="flex items-center space-x-2 px-4 py-1.5 bg-transparent text-[#888888] hover:text-white font-medium text-sm rounded transition-colors duration-150"
      >
        <RotateCcw size={16} />
        <span>Reset</span>
      </button>
    </div>
  );
}
