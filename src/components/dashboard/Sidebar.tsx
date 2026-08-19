'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';

interface SidebarItem {
  id: string;
  title: string;
  slugArray: string[];
}

interface SidebarGroup {
  group: string;
  items: SidebarItem[];
}

interface SidebarProps {
  modules: SidebarGroup[];
}

export default function Sidebar({ modules }: SidebarProps) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  // Example pathname: /learn/javascript/engine/execution-context
  // The "id" is javascript/engine/execution-context
  const activeModule = pathname.replace('/learn/', '');

  return (
    <aside className="relative w-full md:w-64 bg-white dark:bg-[#000000] flex flex-col shrink-0 border-b md:border-b-0 md:border-r border-neutral-200 dark:border-[#111111] z-50">
      <div className="px-4 h-14 flex items-center justify-between border-b border-transparent relative z-[70] bg-white dark:bg-[#000000]">
        <Link href="/" className="flex items-center gap-2 text-[14px] font-semibold tracking-tight text-neutral-900 dark:text-[#eaeaea] hover:opacity-80 transition-opacity">
          <div className="relative w-8 h-8 rounded overflow-hidden shadow-sm border border-[#333333]">
            <Image src="/logo.png" alt="JS-Mastery Logo" fill sizes="32px" className="object-cover" />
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
                const href = `/learn/${item.id}`;
                const isActive = activeModule === item.id;
                
                return (
                  <Link
                    key={item.id}
                    href={href}
                    onClick={() => setIsOpen(false)}
                    className={`block px-3 py-1.5 text-[13px] rounded-md transition-colors ${
                      isActive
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
