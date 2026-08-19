import React from 'react';
import CodePlayground from './CodePlayground';
import TryInSimulator from './TryInSimulator';
import GithubSlugger from 'github-slugger';

// Helper to extract text from React children
const getText = (children: React.ReactNode): string => {
  if (typeof children === 'string') return children;
  if (typeof children === 'number') return children.toString();
  if (Array.isArray(children)) return children.map(getText).join('');
  if (React.isValidElement(children)) return getText((children.props as any).children);
  return '';
};

export const mdxComponents = {
  CodePlayground,
  TryInSimulator,
  h2: ({ children, ...props }: any) => {
    const slugger = new GithubSlugger();
    const id = slugger.slug(getText(children));
    return (
      <h2 id={id} className="scroll-mt-20 group flex items-center gap-2" {...props}>
        {children}
        <a href={`#${id}`} className="opacity-0 group-hover:opacity-100 text-emerald-500 transition-opacity ml-2">
          #
        </a>
      </h2>
    );
  },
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
  Tip: ({ children }: { children: React.ReactNode }) => (
    <div className="my-6 p-4 border border-emerald-200 dark:border-emerald-900/50 rounded-lg bg-emerald-50/50 dark:bg-emerald-950/20 flex gap-3 text-emerald-900 dark:text-emerald-100">
      <svg className="w-5 h-5 shrink-0 mt-0.5 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>
      <div className="text-[14px] leading-relaxed prose-p:my-0">
        {children}
      </div>
    </div>
  ),
  ExpectedOutput: ({ output }: { output: string }) => (
    <div className="my-6 border border-neutral-200 dark:border-[#333333] rounded-lg overflow-hidden bg-white dark:bg-[#000000]">
      <div className="px-4 py-2 border-b border-neutral-200 dark:border-[#333333] text-[12px] font-bold tracking-widest text-neutral-500 bg-neutral-50 dark:bg-[#0a0a0a] uppercase flex items-center gap-2">
        <svg className="w-4 h-4 text-neutral-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l3 3-3 3m5 0h3M4 15V9a2 2 0 012-2h12a2 2 0 012 2v6a2 2 0 01-2 2H6a2 2 0 01-2-2z" /></svg>
        Expected Console Output
      </div>
      <div className="p-4 font-mono text-[13px] text-neutral-800 dark:text-[#eaeaea] whitespace-pre-wrap leading-relaxed">
        {output}
      </div>
    </div>
  ),
  Comparison: ({ leftTitle, leftContent, rightTitle, rightContent }: any) => (
    <div className="my-8 grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="border border-red-200 dark:border-red-900/30 rounded-lg overflow-hidden">
        <div className="px-4 py-2 bg-red-50 dark:bg-red-950/20 border-b border-red-200 dark:border-red-900/30 text-[13px] font-semibold text-red-700 dark:text-red-400">
          {leftTitle}
        </div>
        <div className="p-4 text-[14px] bg-white dark:bg-transparent">
          {leftContent}
        </div>
      </div>
      <div className="border border-emerald-200 dark:border-emerald-900/30 rounded-lg overflow-hidden">
        <div className="px-4 py-2 bg-emerald-50 dark:bg-emerald-950/20 border-b border-emerald-200 dark:border-emerald-900/30 text-[13px] font-semibold text-emerald-700 dark:text-emerald-400">
          {rightTitle}
        </div>
        <div className="p-4 text-[14px] bg-white dark:bg-transparent">
          {rightContent}
        </div>
      </div>
    </div>
  ),
  Quiz: ({ question, options = [], answer, explanation }: any) => {
    // Basic wrapper, actual interactivity can be added later if needed. For now, it reveals on hover.
    const safeOptions = Array.isArray(options) ? options : [];
    
    return (
      <div className="my-8 border border-purple-200 dark:border-purple-900/30 rounded-lg overflow-hidden bg-purple-50/30 dark:bg-purple-950/10">
        <div className="px-4 py-3 border-b border-purple-200 dark:border-purple-900/30 text-[14px] font-semibold text-purple-900 dark:text-purple-300 flex items-center gap-2">
          <svg className="w-5 h-5 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          Quick Check
        </div>
        <div className="p-4 text-[14px]">
          <p className="font-medium text-neutral-900 dark:text-[#eaeaea] mb-4">{question}</p>
          <ul className="space-y-2 mb-6">
            {safeOptions.map((opt: string, i: number) => (
              <li key={i} className="flex items-start gap-2 text-neutral-700 dark:text-[#a1a1a1]">
                <span className="w-5 h-5 shrink-0 rounded-full border border-neutral-300 dark:border-[#444] flex items-center justify-center text-[11px] mt-0.5">{i + 1}</span>
                {opt}
              </li>
            ))}
          </ul>
          <details className="group cursor-pointer">
            <summary className="text-[13px] font-medium text-purple-600 dark:text-purple-400 outline-none list-none flex items-center gap-1">
              <span className="group-open:hidden">▶ Show Answer</span>
              <span className="hidden group-open:inline">▼ Hide Answer</span>
            </summary>
            <div className="mt-3 p-3 bg-white dark:bg-[#111111] border border-neutral-200 dark:border-[#333] rounded text-[13.5px] text-neutral-800 dark:text-[#ccc]">
              <p className="font-bold text-emerald-600 dark:text-emerald-500 mb-1">Answer: {answer}</p>
              <p>{explanation}</p>
            </div>
          </details>
        </div>
      </div>
    );
  },
  Callout: ({ title, children }: any) => (
    <div className="my-6 border-l-4 border-neutral-800 dark:border-neutral-200 pl-4 py-1">
      {title && <strong className="block text-[14px] text-neutral-900 dark:text-white mb-1">{title}</strong>}
      <div className="text-[14px] text-neutral-600 dark:text-[#a1a1a1] leading-relaxed">
        {children}
      </div>
    </div>
  ),
  CodeExample: ({ code, language }: any) => (
    <div className="my-6 rounded-lg overflow-hidden border border-neutral-200 dark:border-[#333333]">
      <pre className="p-4 bg-neutral-50 dark:bg-[#0a0a0a] text-[13px] font-mono overflow-x-auto text-neutral-800 dark:text-[#eaeaea] leading-loose">
        <code>{code}</code>
      </pre>
    </div>
  ),
  pre: ({ children, ...props }: any) => (
    <pre className="p-4 my-6 bg-neutral-50 dark:bg-[#0a0a0a] border border-neutral-200 dark:border-[#333] rounded-lg text-[13px] font-mono overflow-x-auto text-neutral-800 dark:text-[#eaeaea] leading-relaxed" {...props}>
      {children}
    </pre>
  ),
  code: ({ children, className, ...props }: any) => {
    // Inline code styling vs block code
    const isInline = !className;
    return isInline ? (
      <code className="px-1.5 py-0.5 bg-neutral-100 dark:bg-[#1a1a1a] border border-neutral-200 dark:border-[#333] text-neutral-800 dark:text-[#eaeaea] rounded text-[0.85em] font-mono" {...props}>
        {children}
      </code>
    ) : (
      <code className={className} {...props}>{children}</code>
    );
  },
  Diagram: ({ type }: { type: string }) => {
    // Placeholder for actual diagrams based on type
    return (
      <div className="my-8 p-8 border border-neutral-200 dark:border-[#333333] rounded-lg bg-neutral-50 dark:bg-[#0a0a0a] flex items-center justify-center text-neutral-500 text-sm italic">
        [ Diagram: {type} ]
      </div>
    );
  }
};
