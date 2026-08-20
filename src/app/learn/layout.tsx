import React from 'react';

export default function LearnLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex-1 flex flex-col w-full min-h-[calc(100vh-56px)] bg-white dark:bg-[#000000] text-neutral-900 dark:text-white">
      {children}
    </div>
  );
}
