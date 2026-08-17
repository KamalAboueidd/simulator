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
          <AnimatePresence initial={false}>
            {visibleLogs.map((log) => (
              <motion.div 
                key={log.id} 
                initial={{ opacity: 0, x: -10, backgroundColor: 'rgba(16, 185, 129, 0.2)' }}
                animate={{ opacity: 1, x: 0, backgroundColor: 'rgba(16, 185, 129, 0)' }}
                transition={{ duration: 0.5 }}
                className={`border-b pb-1 break-words px-1 rounded-sm ${
                  log.method === 'error' ? 'text-red-500 dark:text-red-400 border-red-100 dark:border-red-900/50 bg-red-50 dark:bg-red-900/10' :
                  log.method === 'warn' ? 'text-yellow-600 dark:text-yellow-400 border-yellow-100 dark:border-yellow-900/50 bg-yellow-50 dark:bg-yellow-900/10' :
                  log.method === 'info' ? 'text-blue-500 dark:text-blue-400 border-blue-100 dark:border-blue-900/50' :
                  'text-neutral-700 dark:text-[#a3a3a3] border-neutral-100 dark:border-[#111111]'
                }`}
              >
                <span className={`mr-2 ${
                   log.method === 'error' ? 'text-red-600 dark:text-red-500 font-bold' :
                   log.method === 'warn' ? 'text-yellow-700 dark:text-yellow-500 font-bold' :
                   log.method === 'info' ? 'text-blue-600 dark:text-blue-500 font-bold' :
                   'text-neutral-400 dark:text-[#555555]'
                }`}>
                   {log.method === 'error' ? 'x' : log.method === 'warn' ? '!' : log.method === 'info' ? 'i' : '>'}
                </span>
                {log.values.join(' ')}
              </motion.div>
            ))}
          </AnimatePresence>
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
