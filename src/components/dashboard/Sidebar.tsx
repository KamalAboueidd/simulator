'use client';

import React from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

const curriculum = [
  {
    section: 'JS Engine Basics',
    items: [
      { id: 'context', title: 'Execution Context' },
      { id: 'hoisting', title: 'Hoisting' },
    ]
  },
  {
    group: 'Advanced',
    items: [
      { id: 'callstack', title: 'The Call Stack' },
      { id: 'closures', title: 'Closures' },
    ]
  }
];

export default function Sidebar() {
  const searchParams = useSearchParams();
  const activeModule = searchParams.get('module') || 'context';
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
      
      <nav className={`${isOpen ? 'flex' : 'hidden'} md:flex flex-col flex-1 overflow-y-auto px-3 py-6 space-y-8 absolute md:relative top-14 md:top-0 left-0 w-full md:w-auto h-[calc(100dvh-56px)] md:h-auto bg-white dark:bg-[#000000] border-b md:border-b-0 border-neutral-200 dark:border-[#111111]`}>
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
