import React from 'react';
import { cn } from "../../lib/utils";

export default function EditorSkeleton() {
  return (
    <div className={cn('flex-1', 'flex', 'items-center', 'justify-center', 'w-full', 'h-full', 'bg-white', 'dark:bg-[#000000]')}>
      <div className={cn('w-6', 'h-6', 'border-2', 'border-neutral-300', 'border-t-neutral-900', 'dark:border-neutral-700', 'dark:border-t-white', 'rounded-full', 'animate-spin')} />
    </div>
  );
}

// hello JS PLATFORM