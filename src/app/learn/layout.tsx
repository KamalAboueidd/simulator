import React, { Suspense } from 'react';
import Image from 'next/image';
import Sidebar from '@/components/dashboard/Sidebar';

import { ThemeToggle } from '@/components/ThemeToggle';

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
        
        {/* Vercel-Style Footer (Desktop Only) */}
        <footer className="h-10 border-t border-neutral-200 dark:border-[#222222] bg-white dark:bg-[#000000] shrink-0 hidden md:flex items-center justify-between px-4 md:px-6">
          <span className="text-[12px] text-neutral-500 dark:text-[#888888]">
            Developed by <a href="mailto:kamalaboueidd@gmail.com" className="text-neutral-900 dark:text-[#eaeaea] hover:underline font-medium">KAA</a>
          </span>
          <ThemeToggle />
        </footer>
      </div>
    </div>
  );
}
