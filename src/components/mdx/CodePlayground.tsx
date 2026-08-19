'use client';

import React, { useState } from 'react';
import DynamicEditor from '@/components/editor/DynamicEditor';
import ConsoleOutput from '@/components/visualizer/ConsoleOutput';
import { useSimulator } from './SimulatorContext';
import { ConsoleEntry } from '@/types/engine';

interface CodePlaygroundProps {
  code: string;
  language?: string;
  title?: string;
}

export default function CodePlayground({ code: initialCode, title }: CodePlaygroundProps) {
  const [code, setCode] = useState(initialCode);
  const [logs, setLogs] = useState<ConsoleEntry[]>([]);
  const [error, setError] = useState<string | null>(null);
  const { onTryIt } = useSimulator();

  const runCode = () => {
    setLogs([]);
    setError(null);
    
    const mockConsole = {
      ...console,
      log: (...args: any[]) => {
        const msg = args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ');
        setLogs(prev => [...prev, { id: Date.now().toString() + Math.random(), method: 'log', values: [msg], virtualTime: 0 }]);
      },
      error: (...args: any[]) => {
        const msg = args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ');
        setLogs(prev => [...prev, { id: Date.now().toString() + Math.random(), method: 'error', values: [msg], virtualTime: 0 }]);
      },
      warn: (...args: any[]) => {
        const msg = args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ');
        setLogs(prev => [...prev, { id: Date.now().toString() + Math.random(), method: 'warn', values: [msg], virtualTime: 0 }]);
      }
    };

    try {
      // Basic sandbox execution
      const execute = new Function('console', code);
      execute(mockConsole);
    } catch (err: any) {
      setError(err.toString());
    }
  };

  const clearConsole = () => {
    setLogs([]);
    setError(null);
  };

  return (
    <div className="my-8 border border-neutral-200 dark:border-[#333333] rounded-lg overflow-hidden bg-white dark:bg-[#000000] flex flex-col">
      {title && (
        <div className="px-4 py-2 border-b border-neutral-200 dark:border-[#333333] text-[13px] font-medium text-neutral-600 dark:text-[#a1a1a1] bg-neutral-50 dark:bg-[#0a0a0a]">
          {title}
        </div>
      )}
      
      <div className="h-[250px] relative">
        <DynamicEditor value={code} onChange={(val) => setCode(val || '')} />
      </div>

      <div className="p-3 bg-neutral-50 dark:bg-[#0a0a0a] border-t border-b border-neutral-200 dark:border-[#333333] flex justify-between items-center shrink-0">
        <button 
          onClick={runCode} 
          className="px-4 py-1.5 bg-black dark:bg-white text-white dark:text-black text-[13px] font-medium rounded-md transition-transform active:scale-95 hover:bg-neutral-800 dark:hover:bg-[#e1e1e1]"
        >
          Run Code
        </button>
        <button 
          onClick={() => onTryIt(code)} 
          className="group px-3 py-1.5 text-neutral-700 dark:text-neutral-300 text-[13px] font-medium rounded-md transition-all cursor-pointer hover:bg-neutral-200 dark:hover:bg-[#222222] flex items-center gap-2"
        >
          Try in Simulator
          <svg className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
        </button>
      </div>

      {/* Output Console (only show if there's output or error) */}
      {(logs.length > 0 || error) && (
        <div className="h-[150px] overflow-hidden flex flex-col bg-neutral-50 dark:bg-[#050505]">
          <ConsoleOutput logs={logs} error={error} onClear={clearConsole} />
        </div>
      )}
    </div>
  );
}
