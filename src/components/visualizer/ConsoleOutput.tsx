'use client';

import React, { useRef, useEffect, useState } from 'react';
import { Ban } from 'lucide-react';

interface ConsoleOutputProps {
  logs: string[];
  error: string | null;
  onClear?: () => void;
}

export default function ConsoleOutput({ logs, error, onClear }: ConsoleOutputProps) {
  const bottomRef = useRef<HTMLDivElement>(null);
  const [clearIndex, setClearIndex] = useState(0);

  // Reset clear index if logs are fully reset (e.g., when running code again)
  useEffect(() => {
    if (logs.length < clearIndex) {
      setClearIndex(0);
    }
  }, [logs.length, clearIndex]);

  const visibleLogs = logs.slice(clearIndex);
  const isEmpty = visibleLogs.length === 0 && !error;

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [visibleLogs.length, error]);

  const handleClear = () => {
    if (onClear) {
      onClear();
    } else {
      setClearIndex(logs.length);
    }
  };

  return (
    <div className="flex-1 bg-white dark:bg-[#000000] border border-neutral-200 dark:border-[#222222] rounded-xl overflow-hidden shadow-sm flex flex-col min-h-0 font-mono">
      <div className="bg-neutral-100 dark:bg-[#111111] px-4 py-2 border-b border-neutral-200 dark:border-[#222222] shrink-0 flex justify-between items-center">
        <h3 className="text-xs font-semibold capitalize tracking-widest text-neutral-600 dark:text-neutral-400">Console Output</h3>
        <button 
          onClick={handleClear}
          disabled={isEmpty}
          className={`flex items-center justify-center p-1 rounded transition-colors ${
            isEmpty 
              ? 'text-neutral-300 dark:text-[#333333] cursor-not-allowed' 
              : 'text-neutral-500 hover:text-neutral-900 dark:hover:text-[#eeeeee] hover:bg-neutral-200 dark:hover:bg-[#222222]'
          }`}
          title="Clear Console"
        >
          <Ban size={14} />
        </button>
      </div>
      <div className="flex-1 p-3 overflow-y-auto bg-white dark:bg-[#000000] text-sm">
        {isEmpty && (
          <div className="text-neutral-400 dark:text-[#444444] italic">Waiting for output...</div>
        )}
        <div className="space-y-1">
          {visibleLogs.map((log, i) => (
            <div key={i} className="text-neutral-700 dark:text-[#a3a3a3] border-b border-neutral-100 dark:border-[#111111] pb-1 break-words">
              <span className="text-neutral-400 dark:text-[#555555] mr-2">{'>'}</span>{log}
            </div>
          ))}
          {error && (
            <div className="text-red-600 dark:text-red-400 bg-red-50 dark:bg-[#2a0e0e]/50 p-2 rounded border border-red-200 dark:border-red-900/50 mt-2 break-words">
              <span className="text-red-500 dark:text-red-600 mr-2">x</span>{error}
            </div>
          )}
          <div ref={bottomRef} />
        </div>
      </div>
    </div>
  );
}
