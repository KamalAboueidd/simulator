'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

import Image from 'next/image';

const modules = [
  {
    group: 'Engine & Memory',
    items: [
      { id: 'engine', title: 'How JS works in Engine' },
      { id: 'single-thread', title: 'Single Thread' },
      { id: 'callstack', title: 'Call Stack' },
      { id: 'garbage-collector', title: 'Garbage Collector' },
      { id: 'type-coercion', title: 'Type Coercion & Equality' },
    ]
  },
  {
    group: 'Execution & Scope',
    items: [
      { id: 'execution-context', title: 'Execution Context' },
      { id: 'lexical-env', title: 'Lexical Environment' },
      { id: 'variables', title: 'Variables & Scope' },
      { id: 'hoisting', title: 'Hoisting' },
      { id: 'closures', title: 'Closures' },
      { id: 'function-invocation', title: 'Function Invocation' },
    ]
  },
  {
    group: 'Asynchronous JS',
    items: [
      { id: 'callbacks', title: 'Callbacks' },
      { id: 'promises', title: 'Promises & Async/Await' },
      { id: 'web-workers', title: 'Web Workers' },
    ]
  },
  {
    group: 'Advanced Patterns',
    items: [
      { id: 'prototypes', title: 'Prototypes' },
      { id: 'proxy-reflect', title: 'Proxy & Reflect API' },
      { id: 'generators', title: 'Generators & Iterators' },
      { id: 'this-keyword', title: 'The "this" Keyword' },
      { id: 'getters-setters', title: 'Getters & Setters' },
      { id: 'currying', title: 'Currying & Partial App' },
      { id: 'event-propagation', title: 'Event Propagation' },
      { id: 'debouncing', title: 'Debounce & Throttle' },
    ]
  },
  {
    group: 'Data & APIs',
    items: [
      { id: 'map', title: 'Map' },
      { id: 'set', title: 'Set' },
      { id: 'weakmap', title: 'WeakMap' },
      { id: 'weakset', title: 'WeakSet' },
      { id: 'modules', title: 'Modules (ESM vs CJS)' },
    ]
  },
  {
    group: 'Interview Preparation',
    items: [
      { id: 'interview-scope', title: 'Scope & TDZ Puzzles' },
      { id: 'interview-closures', title: 'Closures & Memory Leaks' },
      { id: 'interview-async', title: 'Event Loop & Async Traps' },
    ]
  }
];

export default function Sidebar() {
  const searchParams = useSearchParams();
  const activeModule = searchParams.get('module') || 'garbage-collector';
  const [isOpen, setIsOpen] = useState(false);

  return (
    <aside className="relative w-full md:w-64 bg-white dark:bg-[#000000] flex flex-col shrink-0 border-b md:border-b-0 md:border-r border-neutral-200 dark:border-[#111111] z-50">
      <div className="px-4 h-14 flex items-center justify-between border-b border-transparent relative z-[70] bg-white dark:bg-[#000000]">
        <Link href="/" className="flex items-center gap-2 text-[14px] font-semibold tracking-tight text-neutral-900 dark:text-[#eaeaea] hover:opacity-80 transition-opacity">
          <div className="relative w-6 h-6 flex items-center justify-center rounded-full overflow-hidden border border-neutral-200 dark:border-[#333333] shadow-sm">
            <Image src="/logo.png" alt="JS-Mastery Logo" fill className="object-cover" />
          </div>
          JS Engine
        </Link>
        <button 
          className="md:hidden p-2 -mr-2 text-neutral-600 dark:text-[#a1a1a1] hover:text-black dark:hover:text-white transition-transform active:scale-95"
          onClick={() => setIsOpen(!isOpen)}
        >
          <svg className={`w-5 h-5 transition-transform duration-300 ${isOpen ? 'rotate-90' : 'rotate-0'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>
      
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="md:hidden fixed inset-0 top-14 bg-black/50 z-[50] backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        />
      )}

      <nav className={`flex flex-col flex-1 overflow-y-auto px-3 py-6 space-y-8 fixed md:relative top-14 md:top-0 left-0 w-64 md:w-auto h-[calc(100dvh-56px)] md:h-auto bg-white dark:bg-[#000000] border-r border-neutral-200 dark:border-[#111111] z-[60] transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
        
        {/* Playground Link */}
        <div className="mb-2">
          <Link 
            href="/simulator"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-2 px-3 py-2 text-[13px] font-semibold rounded-md bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/30 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 transition-colors"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            Open JS Playground
          </Link>
        </div>

        {modules.map((group) => (
          <div key={group.group}>
            <h3 className="px-3 text-[11px] font-semibold tracking-widest uppercase text-neutral-400 dark:text-[#666666] mb-3">
              {group.group}
            </h3>
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const isInterview = group.group === 'Interview Preparation';
                const href = isInterview ? `/interview?q=${item.id}` : `/learn?module=${item.id}`;
                return (
                  <Link
                    key={item.id}
                    href={href}
                    onClick={() => setIsOpen(false)}
                    className={`block px-3 py-1.5 text-[13px] rounded-md transition-colors ${
                      activeModule === item.id 
                        ? 'bg-neutral-100 dark:bg-[#1a1a1a] text-neutral-900 dark:text-[#eaeaea] font-medium' 
                        : 'text-neutral-600 dark:text-[#a1a1a1] hover:bg-neutral-50 dark:hover:bg-[#111111] hover:text-neutral-900 dark:hover:text-[#eaeaea]'
                    }`}
                  >
                    {item.title}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>
    </aside>
  );
}
