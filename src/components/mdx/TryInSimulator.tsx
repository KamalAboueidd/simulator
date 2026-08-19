'use client';

import React from 'react';
import { useSimulator } from './SimulatorContext';

export default function TryInSimulator({ code }: { code: string }) {
  const { onTryIt } = useSimulator();
  return (
    <div className="my-6">
      <button 
        onClick={() => onTryIt(code)} 
        className="group px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-[14px] font-medium rounded-md transition-all cursor-pointer flex items-center gap-2 shadow-sm"
      >
        <span className="w-2 h-2 rounded-full bg-emerald-300 animate-pulse"></span>
        Try Example in Full Simulator
        <svg className="w-4 h-4 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
        </svg>
      </button>
    </div>
  );
}
