import React from 'react';
import CodePlayground from './CodePlayground';
import TryInSimulator from './TryInSimulator';

export const mdxComponents = {
  CodePlayground,
  TryInSimulator,
  Note: ({ children }: { children: React.ReactNode }) => (
    <div className="my-6 p-4 border border-blue-200 dark:border-blue-900/50 rounded-lg bg-blue-50/50 dark:bg-blue-950/20 flex gap-3 text-blue-900 dark:text-blue-100">
      <svg className="w-5 h-5 shrink-0 mt-0.5 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
      <div className="text-[14px] leading-relaxed prose-p:my-0">
        {children}
      </div>
    </div>
  ),
  Warning: ({ children }: { children: React.ReactNode }) => (
    <div className="my-6 p-4 border border-amber-200 dark:border-amber-900/50 rounded-lg bg-amber-50/50 dark:bg-amber-950/20 flex gap-3 text-amber-900 dark:text-amber-100">
      <svg className="w-5 h-5 shrink-0 mt-0.5 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
      <div className="text-[14px] leading-relaxed prose-p:my-0">
        {children}
      </div>
    </div>
  ),
  Diagram: ({ type }: { type: string }) => {
    // Placeholder for actual diagrams based on type
    return (
      <div className="my-8 p-8 border border-neutral-200 dark:border-[#333333] rounded-lg bg-neutral-50 dark:bg-[#0a0a0a] flex items-center justify-center text-neutral-500 text-sm italic">
        [ Diagram: {type} ]
      </div>
    );
  }
};
