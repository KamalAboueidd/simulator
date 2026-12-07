'use client';

import React, { useRef, useEffect, useState } from 'react';
import { Ban } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import { ConsoleEntry } from '../../types/engine';

interface ConsoleOutputProps {
  logs: ConsoleEntry[];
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
    <div className="flex-1 bg-[var(--surface)] border border-[var(--border)] rounded-xl overflow-hidden flex flex-col min-h-0 font-mono">
      <div className="bg-[var(--surface)] px-4 py-[14px] border-b border-[var(--border)] shrink-0 flex justify-between items-center">
        <h3 className="text-[15px] font-bold tracking-normal text-[var(--text)] font-sans">Console Output</h3>
        <button 
          onClick={handleClear}
          disabled={isEmpty}
          className="flex items-center justify-center p-1 rounded text-[var(--text-muted)] hover:text-[var(--text)] disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
          title="Clear Console"
        >
          <Ban size={16} />
        </button>
      </div>
      <div className="flex-1 p-4 overflow-y-auto bg-[var(--surface)] text-sm font-mono font-medium">
        {isEmpty && (
          <div className="text-[var(--text-muted)] font-medium text-center py-4 font-sans">Waiting for output...</div>
        )}
        <div className="space-y-1.5">
          <AnimatePresence initial={false}>
            {visibleLogs.map((log) => (
              <motion.div 
                key={log.id} 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.25 }}
                className="pb-1 break-words px-1 text-[var(--accent)] font-semibold"
              >
                {log.values.join(' ')}
              </motion.div>
            ))}
          </AnimatePresence>
          {error && (
            <div className="text-red-500 mt-2 break-words font-semibold">
              <span className="text-red-500 font-bold mr-2">x</span>{error}
            </div>
          )}
          <div ref={bottomRef} />
        </div>
      </div>
    </div>
  );
}
