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
  }, [visibleLogs, error]);

  const handleClear = () => {
    if (onClear) {
      onClear();
    } else {
      setClearIndex(logs.length);
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#0a0a0a] border border-[#222222] rounded-md overflow-hidden font-mono">
      <div className="px-4 py-2 border-b border-[#222222] bg-[#000000] flex justify-between items-center shrink-0">
        <h3 className="text-xs font-semibold text-[#888888] tracking-widest uppercase">Console</h3>
        <button 
          onClick={handleClear}
          disabled={isEmpty}
          className={`flex items-center justify-center p-1 rounded transition-colors ${
            isEmpty 
              ? 'text-[#333333] cursor-not-allowed' 
              : 'text-[#555555] hover:text-[#eeeeee] hover:bg-[#222222]'
          }`}
          title="Clear Console"
        >
          <Ban size={14} />
        </button>
      </div>
      <div className="flex-1 p-3 overflow-y-auto bg-[#000000] text-sm">
        {isEmpty && (
          <div className="text-[#444444] italic">Waiting for output...</div>
        )}
        <div className="space-y-1">
          {visibleLogs.map((log, i) => (
            <div key={i} className="text-[#a3a3a3] border-b border-[#111111] pb-1 break-words">
              <span className="text-[#555555] mr-2">{'>'}</span>{log}
            </div>
          ))}
          {error && (
            <div className="text-red-400 bg-[#2a0e0e]/50 p-2 rounded border border-red-900/50 mt-2 break-words">
              <span className="text-red-600 mr-2">x</span>{error}
            </div>
          )}
          <div ref={bottomRef} />
        </div>
      </div>
    </div>
  );
}
