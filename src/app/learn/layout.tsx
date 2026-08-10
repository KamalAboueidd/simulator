import React, { Suspense } from 'react';
import Image from 'next/image';
import Sidebar from '@/components/dashboard/Sidebar';

export default function LearnLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex-1 flex flex-col md:flex-row w-full overflow-hidden bg-white dark:bg-[#000000] text-neutral-900 dark:text-white transition-colors duration-300">
      {/* Sidebar - Vercel Style */}
      <Suspense fallback={<div className="w-full md:w-64 bg-white dark:bg-[#000000] border-b md:border-r border-neutral-200 dark:border-[#111111]" />}>
        <Sidebar />
      </Suspense>

      {/* Main Workspace Area */}
      <div className="flex-1 flex flex-col min-w-0 min-h-0">
        
        {/* Dynamic Content Area */}
        <div className="flex-1 overflow-y-auto flex flex-col min-h-0">
          {children}
        </div>
        
        {/* Vercel-Style Footer */}
        <footer className="h-14 border-t border-neutral-200 dark:border-[#222222] bg-white dark:bg-[#000000] shrink-0 flex items-center justify-between px-4 md:px-6">
          <div className="flex items-center gap-3 md:gap-6">
            <div className="flex items-center gap-2">
              <div className="relative w-5 h-5 flex items-center justify-center rounded-sm overflow-hidden border border-neutral-200 dark:border-[#333333]">
                <Image src="/logo.png" alt="JS-Mastery Logo" fill className="object-cover" />
              </div>
              <span className="font-semibold text-sm tracking-tight text-neutral-900 dark:text-[#eaeaea]">JS-Mastery</span>
            </div>
            <div className="hidden md:block w-px h-4 bg-neutral-200 dark:bg-[#333333]"></div>
            <div className="hidden md:flex items-center gap-2 text-[11px] font-mono tracking-widest text-[#0070F3]">
              <span className="w-2 h-2 rounded-full bg-[#0070F3] animate-pulse"></span>
              ALL SYSTEMS NORMAL.
            </div>
          </div>
          <div className="flex items-center gap-3 md:gap-4">
            <span className="hidden md:inline text-[12px] text-neutral-500 dark:text-[#888888]">
              Developed by <a href="https://github.com/kamalaboueidd" target="_blank" rel="noopener noreferrer" className="text-neutral-900 dark:text-[#eaeaea] hover:underline font-medium">Kamal Abou Eid</a>
            </span>
          </div>
        </footer>
      </div>
    </div>
  );
}
