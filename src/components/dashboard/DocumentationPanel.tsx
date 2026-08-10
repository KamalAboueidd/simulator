'use client';

import React from 'react';
import { useSearchParams } from 'next/navigation';
import { getContentMap } from '@/lib/contentData';
import { ThemeToggle } from '@/components/ThemeToggle';

function CodeExample({ code, title, onTryIt }: { code: string, title?: string, onTryIt: (code: string) => void }) {
  return (
    <div className="my-8 border border-neutral-200 dark:border-[#333333] rounded-lg overflow-hidden bg-white dark:bg-[#000000]">
      {title && <div className="px-4 py-2.5 border-b border-neutral-200 dark:border-[#333333] text-[13px] font-medium text-neutral-600 dark:text-[#a1a1a1] bg-neutral-50 dark:bg-[#0a0a0a]">{title}</div>}
      <div className="p-4 font-mono text-[13px] text-neutral-800 dark:text-[#eaeaea] whitespace-pre text-left overflow-x-auto leading-relaxed">
        {code}
      </div>
      <div className="p-3 bg-neutral-50 dark:bg-[#0a0a0a] border-t border-neutral-200 dark:border-[#333333] flex justify-between items-center">
        <span className="text-[12px] text-neutral-500 dark:text-[#666666]">Interactive JS Engine</span>
        <button onClick={() => onTryIt(code)} className="group px-3 py-1.5 bg-black dark:bg-white text-white dark:text-black text-[13px] font-medium rounded-md transition-all cursor-pointer hover:scale-[1.02] active:scale-[0.98] flex items-center gap-2 hover:bg-neutral-800 dark:hover:bg-[#e1e1e1]">
          Run in Engine
          <svg className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
        </button>
      </div>
    </div>
  );
}

function InlineCode({ children }: { children: React.ReactNode }) {
  return (
    <code className="px-1.5 py-0.5 rounded-md bg-neutral-100 dark:bg-[#111111] border border-neutral-200 dark:border-[#333333] text-[13px] text-neutral-900 dark:text-[#eaeaea] font-mono">
      {children}
    </code>
  );
}

function InfoAlert({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-8 p-4 border border-neutral-200 dark:border-[#333333] rounded-lg bg-neutral-50 dark:bg-[#0a0a0a] flex gap-3">
      <svg className="w-5 h-5 text-neutral-500 dark:text-[#888888] shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
      <div className="text-[14px] text-neutral-600 dark:text-[#a1a1a1] leading-relaxed">
        {children}
      </div>
    </div>
  );
}

export default function DocumentationPanel({ onTryIt }: { onTryIt: (code: string) => void }) {
  const searchParams = useSearchParams();
  const moduleId = searchParams.get('module') || 'garbage-collector';

  const contentMap = React.useMemo(() => getContentMap({
    CodeExample,
    InlineCode,
    InfoAlert,
    onTryIt
  }), [onTryIt]);

  const data = contentMap[moduleId as keyof typeof contentMap] || contentMap['garbage-collector'];

  return (
    <article className="flex-1 min-h-0 bg-white dark:bg-[#000000] border-r border-neutral-200 dark:border-[#111111] overflow-y-auto w-full">
      <div className="p-8 lg:px-16 lg:py-24 max-w-[800px] mx-auto w-full pb-32">
        
        <h1 className="text-[32px] font-bold tracking-tight mb-10 text-neutral-900 dark:text-[#eaeaea]">
          {data.title}
        </h1>

        <div>
          {data.content}
        </div>
        
        {/* Mobile-Only Footer (Scrolls with content) */}
        <div className="md:hidden mt-12 pt-4 border-t border-neutral-200 dark:border-[#222222] flex items-center justify-between pb-12">
          <span className="text-[12px] text-neutral-500 dark:text-[#888888]">
            Developed by <a href="mailto:kamalaboueidd@gmail.com" className="text-neutral-900 dark:text-[#eaeaea] hover:underline font-medium">KAA</a>
          </span>
          <ThemeToggle />
        </div>
      </div>
    </article>
  );
}
