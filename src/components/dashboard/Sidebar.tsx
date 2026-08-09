'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

export const SystemIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect width="24" height="24" rx="6" className="fill-black dark:fill-white" />
    <path d="M14.5 16.5C13.5 17.5 12 18 10 18C8 18 6.5 17.5 5.5 16.5L6.5 15C7.5 16 8.5 16.5 10 16.5C11.5 16.5 12.5 16 12.5 15C12.5 14 11.5 13.5 9.5 13C7.5 12.5 5.5 11.5 5.5 9C5.5 6.5 7.5 5 10 5C12 5 13.5 5.5 14.5 6.5L13.5 8C12.5 7 11.5 6.5 10 6.5C8.5 6.5 7.5 7 7.5 8C7.5 9 8.5 9.5 10.5 10C12.5 10.5 14.5 11.5 14.5 14C14.5 16.5 13.5 18 11.5 18C9.5 18 7.5 17 6.5 15.5L7.5 14Z" className="fill-white dark:fill-black" />
  </svg>
);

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
      <div className="px-4 h-14 flex items-center justify-between border-b border-transparent">
        <Link href="/" className="flex items-center gap-2 text-[14px] font-semibold tracking-tight text-neutral-900 dark:text-[#eaeaea] hover:opacity-80 transition-opacity">
          <SystemIcon className="w-4 h-4" />
          JS Engine
        </Link>
        <button 
          className="md:hidden p-2 -mr-2 text-neutral-600 dark:text-[#a1a1a1] hover:text-black dark:hover:text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>
      
      <nav className={`${isOpen ? 'flex' : 'hidden'} md:flex flex-col flex-1 overflow-y-auto px-3 py-6 space-y-8 fixed md:relative top-14 md:top-0 left-0 w-full md:w-auto h-[calc(100dvh-56px)] md:h-auto bg-white/95 dark:bg-[#000000]/95 backdrop-blur-md md:bg-white md:dark:bg-[#000000] border-r border-neutral-200 dark:border-[#111111] z-[60]`}>
        
        {/* Playground Link */}
        <div className="mb-2">
          <Link 
            href="/dashboard/playground"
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
              {group.items.map((item) => (
                <Link
                  key={item.id}
                  href={`/dashboard?module=${item.id}`}
                  onClick={() => setIsOpen(false)}
                  className={`block px-3 py-1.5 text-[13px] rounded-md transition-colors ${
                    activeModule === item.id 
                      ? 'bg-neutral-100 dark:bg-[#1a1a1a] text-neutral-900 dark:text-[#eaeaea] font-medium' 
                      : 'text-neutral-600 dark:text-[#a1a1a1] hover:bg-neutral-50 dark:hover:bg-[#111111] hover:text-neutral-900 dark:hover:text-[#eaeaea]'
                  }`}
                >
                  {item.title}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </nav>
    </aside>
  );
}
