import React from 'react';

export default function EditorSkeleton() {
  return (
    <div className="flex-1 flex items-center justify-center w-full h-full bg-white dark:bg-[#000000]">
      <div className="w-6 h-6 border-2 border-neutral-300 border-t-neutral-900 dark:border-neutral-700 dark:border-t-white rounded-full animate-spin" />
    </div>
  );
}
