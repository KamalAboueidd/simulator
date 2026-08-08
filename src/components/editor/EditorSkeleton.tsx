import React from 'react';

export default function EditorSkeleton() {
  return (
    <div className="flex h-full w-full bg-[#0a0a0a] border border-[#222222] rounded-md overflow-hidden">
      {/* Line numbers column */}
      <div className="w-12 border-r border-[#222222] bg-[#000000] py-4 flex flex-col items-end px-3 space-y-2 opacity-50">
        {[...Array(15)].map((_, i) => (
          <div key={i} className="text-[#333333] text-xs font-mono">{i + 1}</div>
        ))}
      </div>
      {/* Code lines */}
      <div className="flex-1 p-4 space-y-3">
        <div className="w-3/4 h-4 bg-[#222222] rounded animate-pulse" />
        <div className="w-1/2 h-4 bg-[#222222] rounded animate-pulse ml-4" />
        <div className="w-2/3 h-4 bg-[#222222] rounded animate-pulse ml-4" />
        <div className="w-1/4 h-4 bg-[#222222] rounded animate-pulse" />
        <div className="w-1/2 h-4 bg-[#222222] rounded animate-pulse" />
      </div>
    </div>
  );
}
