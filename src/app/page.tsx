'use client';

import React from 'react';
import Link from 'next/link';

export default function LandingPage() {
  return (
    <div className="relative flex flex-col items-center justify-start lg:justify-center min-h-[100dvh] overflow-hidden bg-[#000000] text-white px-4 pt-32 lg:pt-0 pb-10 lg:pb-24 selection:bg-white/20">

      {/* Full-bleed Hero Background */}
      <div className="absolute inset-0 z-0 pointer-events-none bg-[#000000]">
        <picture className="block w-full h-full">
          <source media="(min-width: 1024px)" srcSet="/images/hero-desktop.webp" />
          <img
            src="/images/hero-mobile.jpg"
            alt="JavaScript Event Loop architecture diagram"
            loading="eager"
            fetchPriority="high"
            className="w-full h-full object-cover object-center lg:object-right"
          />
        </picture>
      </div>

      {/* Main Content Layout */}
      <div className="relative z-20 w-full max-w-7xl mx-auto flex flex-col lg:flex-row items-start lg:items-center justify-between lg:justify-start flex-1">
        
        {/* Left: Text Content */}
        <div className="w-full max-w-[560px] text-left space-y-6 lg:space-y-8 flex flex-col items-start">
          <h1 className="text-[clamp(2.25rem,5vw,4.5rem)] font-bold tracking-tighter text-white pb-2 leading-tight">
            <span className="lg:whitespace-nowrap">
              See how <span className="text-[#F7DF1E]">JavaScript</span>
            </span>{' '}
            <br /> actually runs.
          </h1>
          
          <div className="hidden lg:block pt-2 lg:pt-6">
            <Link 
              href="/simulator"
              className="inline-flex items-center justify-center px-7 py-2 border border-[#F7DF1E] bg-[#F7DF1E] text-black font-bold text-sm rounded-none cursor-pointer"
            >
              Launch Simulator
            </Link>
          </div>
        </div>

        {/* Mobile: Button below the diagram */}
        <div className="lg:hidden w-full flex justify-start pb-32">
          <Link 
            href="/simulator"
            className="inline-flex items-center justify-center px-7 py-2 border border-[#F7DF1E] bg-[#F7DF1E] text-black font-bold text-sm rounded-none cursor-pointer"
          >
            Launch Simulator
          </Link>
        </div>

      </div>
    </div>
  );
}
