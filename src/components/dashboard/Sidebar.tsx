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
    section: 'Advanced Mechanics',
    items: [
      { id: 'callstack', title: 'The Call Stack' },
      { id: 'eventloop', title: 'Event Loop' },
      { id: 'closures', title: 'Closures' },
    ]
  }
];

export const SystemIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect width="24" height="24" rx="6" className="fill-black dark:fill-white" />
    <path d="M14.5 16.5C13.5 17.5 12 18 10 18C8 18 6.5 17.5 5.5 16.5L6.5 15C7.5 16 8.5 16.5 10 16.5C11.5 16.5 12.5 16 12.5 15C12.5 14 11.5 13.5 9.5 13C7.5 12.5 5.5 11.5 5.5 9C5.5 6.5 7.5 5 10 5C12 5 13.5 5.5 14.5 6.5L13.5 8C12.5 7 11.5 6.5 10 6.5C8.5 6.5 7.5 7 7.5 8C7.5 9 8.5 9.5 10.5 10C12.5 10.5 14.5 11.5 14.5 14C14.5 16.5 13.5 18 11.5 18C9.5 18 7.5 17 6.5 15.5L7.5 14Z" className="fill-white dark:fill-black" />
  </svg>
);

export default function Sidebar() {
  const searchParams = useSearchParams();
  const activeModule = searchParams.get('module') || 'context';

  return (
    <aside className="w-64 bg-white dark:bg-[#000000] flex flex-col shrink-0 border-r border-neutral-200 dark:border-[#111111]">
      <div className="px-4 h-14 flex items-center border-b border-transparent">
        <Link href="/" className="flex items-center gap-2 text-[14px] font-semibold tracking-tight text-neutral-900 dark:text-[#eaeaea] hover:opacity-80 transition-opacity">
          <SystemIcon className="w-4 h-4" />
          JS Engine
        </Link>
      </div>
      <nav className="flex-1 overflow-y-auto px-3 py-6 space-y-8">
        {curriculum.map((group) => (
          <div key={group.section}>
            <h3 className="px-2 mb-2 text-[13px] font-semibold text-neutral-900 dark:text-[#eaeaea]">
              {group.section}
            </h3>
            <div className="space-y-0.5">
              {group.items.map((topic) => {
                const isActive = activeModule === topic.id;
                return (
                  <Link
                    key={topic.id}
                    href={`/dashboard?module=${topic.id}`}
                    className={`block px-2 py-1.5 rounded-md text-[13px] transition-colors duration-150 ${
                      isActive 
                        ? 'bg-neutral-100 dark:bg-[#1a1a1a] text-neutral-900 dark:text-[#eaeaea] font-medium' 
                        : 'text-neutral-600 dark:text-[#888888] font-normal hover:text-neutral-900 dark:hover:text-[#eaeaea] hover:bg-neutral-50 dark:hover:bg-[#111111]'
                    }`}
                  >
                    {topic.title}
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
