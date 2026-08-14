'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import DynamicEditor from '@/components/editor/DynamicEditor';
import ControlBar from '@/components/visualizer/ControlBar';
import DocumentationPanel from '@/components/dashboard/DocumentationPanel';
import ConsoleOutput from '@/components/visualizer/ConsoleOutput';
import { motion, AnimatePresence } from 'framer-motion';
import { ConsoleEntry } from '@/types/engine';

const defaultCode = `// JS-Mastery Module
function main() {
  const x = 10;
  const y = 20;
  return add(x, y);
}

function add(a, b) {
  return a + b;
}

main();`;

function DashboardContent() {
  const [code, setCode] = useState(defaultCode);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [logs, setLogs] = useState<ConsoleEntry[]>([]);
  const [error, setError] = useState<string | null>(null);
  const searchParams = useSearchParams();
  const moduleParam = searchParams.get('module') || 'context';

  const runNativeCode = () => {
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
      const execute = new Function('console', code);
      execute(mockConsole);
    } catch (err: any) {
      setError(err.toString());
    }
  };

  const reset = () => {
    setCode(defaultCode);
    setLogs([]);
    setError(null);
  };

  // Reset editor state when switching modules
  useEffect(() => {
    setIsEditorOpen(false);
  }, [moduleParam]);

  const handleTryIt = (newCode: string) => {
    setCode(newCode);
    setIsEditorOpen(true);
  };

  const clearConsole = () => {
    setLogs([]);
    setError(null);
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col w-full bg-white dark:bg-[#000000]">
      {/* Top Header Shell */}
      <header className="h-14 flex items-center justify-between px-6 border-b border-neutral-200 dark:border-[#222222] shrink-0 bg-neutral-50 dark:bg-[#0a0a0a]">
        <div className={isEditorOpen ? 'hidden md:block' : 'block'}>
          <h2 className="text-xs font-semibold tracking-widest uppercase text-neutral-500">
            Active Lesson: <span className="text-neutral-900 dark:text-white ml-2 capitalize">{moduleParam.replace('-', ' ')}</span>
          </h2>
        </div>
        
        {/* Only show controls if editor is open */}
        {isEditorOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <ControlBar 
              isRunning={false} 
              onRun={runNativeCode} 
              onReset={reset} 
            />
          </motion.div>
        )}
      </header>

      {/* Workspace Split */}
      <main className="flex-1 flex min-h-0 relative overflow-hidden">
        
        {/* Left: Documentation Panel */}
        <div className={`flex-1 flex flex-col min-h-0 min-w-0 transition-all duration-500 ease-in-out ${isEditorOpen ? 'hidden md:flex md:w-[55%] lg:w-[60%] border-r border-neutral-200 dark:border-[#222222]' : 'w-full'}`}>
           <DocumentationPanel onTryIt={handleTryIt} />
        </div>

        {/* Right: Code Editor & Advanced Drawer */}
        <AnimatePresence initial={false}>
          {isEditorOpen && (
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: "spring", bounce: 0, duration: 0.5 }}
              className="absolute md:relative right-0 h-full w-full md:w-[45%] lg:w-[40%] flex flex-col md:overflow-hidden overflow-y-auto bg-white dark:bg-[#000000] border-l border-neutral-200 dark:border-[#222222] z-40 pb-20 md:pb-0"
            >
              
              {/* Close Button */}
              <button 
                onClick={() => setIsEditorOpen(false)}
                className="absolute top-3 right-4 z-50 p-1.5 text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer bg-white/80 dark:bg-black/80 rounded backdrop-blur-sm"
                title="Close Editor"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>

              <div className="min-h-[50vh] md:min-h-0 md:flex-[2] shrink-0 relative pt-12 p-4 flex flex-col">
                <DynamicEditor value={code} onChange={(val) => setCode(val || '')} />
              </div>

              <div className="min-h-[50vh] md:min-h-0 md:flex-[1] shrink-0 border-t border-neutral-200 dark:border-[#222222] flex flex-col p-4">
                <ConsoleOutput logs={logs} error={error} onClear={clearConsole} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<div className="flex-1 flex items-center justify-center w-full h-full bg-white dark:bg-[#000000] min-h-0"><div className="w-6 h-6 border-2 border-neutral-300 border-t-neutral-900 dark:border-neutral-700 dark:border-t-white rounded-full animate-spin" /></div>}>
      <DashboardContent />
    </Suspense>
  );
}
