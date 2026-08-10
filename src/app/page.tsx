'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, useMotionValue, useSpring, useMotionTemplate, AnimatePresence } from 'framer-motion';

// Mock stack for the landing page visualizer preview
const MOCK_STACK = [
  { id: 1, name: 'Global Context' },
  { id: 2, name: 'main()' },
  { id: 3, name: 'calculateTotal()' },
];

const CODE_LINES = [
  { line: 1, text: <><span className="text-[#c678dd]">function</span> <span className="text-[#61afef]">calculateTotal</span>() {'{'}</> },
  { line: 2, text: <>&nbsp;&nbsp;<span className="text-[#c678dd]">return</span> <span className="text-[#d19a66]">100</span>;</> },
  { line: 3, text: <>{'}'}</> },
  { line: 4, text: <></> },
  { line: 5, text: <><span className="text-[#c678dd]">function</span> <span className="text-[#61afef]">main</span>() {'{'}</> },
  { line: 6, text: <>&nbsp;&nbsp;<span className="text-[#61afef]">calculateTotal</span>();</> },
  { line: 7, text: <>{'}'}</> },
  { line: 8, text: <></> },
  { line: 9, text: <><span className="text-[#61afef]">main</span>();</> },
];

export default function LandingPage() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [currentStep, setCurrentStep] = useState(0);

  // Smooth out the mouse movement for the spotlight
  const smoothX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  // Synchronize Code Highlighting & Call Stack
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep(prev => (prev + 1) % 8);
    }, 1400); // Slower, more readable steps
    return () => clearInterval(interval);
  }, []);

  let activeLine: number | null = null;
  let activeStack: { id: number; name: string }[] = [];
  
  if (currentStep === 1) { activeLine = 9; activeStack = [MOCK_STACK[0]]; }
  else if (currentStep === 2) { activeLine = 6; activeStack = [MOCK_STACK[0], MOCK_STACK[1]]; }
  else if (currentStep === 3) { activeLine = 2; activeStack = [MOCK_STACK[0], MOCK_STACK[1], MOCK_STACK[2]]; }
  else if (currentStep === 4) { activeLine = 3; activeStack = [MOCK_STACK[0], MOCK_STACK[1], MOCK_STACK[2]]; }
  else if (currentStep === 5) { activeLine = 6; activeStack = [MOCK_STACK[0], MOCK_STACK[1]]; }
  else if (currentStep === 6) { activeLine = 7; activeStack = [MOCK_STACK[0], MOCK_STACK[1]]; }
  else if (currentStep === 7) { activeLine = 9; activeStack = [MOCK_STACK[0]]; }

  const spotlightBackground = useMotionTemplate`radial-gradient(600px circle at ${smoothX}px ${smoothY}px, rgba(255,255,255,0.06), transparent 40%)`;

  return (
    <div className="relative flex flex-col items-center justify-start lg:justify-center min-h-[100dvh] overflow-x-hidden bg-[#000000] text-white px-4 pt-28 pb-20 lg:py-0 selection:bg-white/20">
      
      {/* Interactive Spotlight */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-10"
        style={{ background: spotlightBackground }}
      />

      {/* Animated Background Elements */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ x: [0, 150, -100, 0], y: [0, -150, 100, 0], scale: [1, 1.2, 0.8, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-neutral-800/20 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{ x: [0, -200, 150, 0], y: [0, 200, -100, 0], scale: [1, 0.8, 1.2, 1] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-neutral-900/30 rounded-full blur-[150px]"
        />
        <div 
          className="absolute inset-0 opacity-[0.4]"
          style={{
            backgroundImage: `linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
            maskImage: 'radial-gradient(ellipse 90% 90% at 50% 50%, #000 30%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(ellipse 90% 90% at 50% 50%, #000 30%, transparent 100%)'
          }}
        />
      </div>

      {/* Main Content Layout (Split Screen on Desktop) */}
      <div className="relative z-20 w-full max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8 pt-10">
        
        {/* Left: Text Content */}
        <div className="flex-1 text-center lg:text-left space-y-8 flex flex-col items-center lg:items-start w-full">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: "easeOut" }}
            className="inline-flex items-center px-4 py-1.5 rounded-full border border-neutral-800 bg-neutral-900/40 backdrop-blur-md text-[11px] font-semibold text-neutral-300 tracking-widest uppercase mb-2 shadow-[0_0_20px_rgba(255,255,255,0.02)] hover:bg-neutral-800/60 transition-colors cursor-default"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 mr-3 animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.8)]" />
            V8 Engine Simulator
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
            className="text-5xl lg:text-7xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-neutral-200 to-neutral-600 pb-2 leading-tight"
          >
            Master JavaScript <br className="hidden lg:block" /> Engine Internals.
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-neutral-400 text-lg lg:text-xl max-w-xl font-light leading-relaxed"
          >
            An advanced interactive environment engineered to decode the core mechanics of JavaScript. Trace execution contexts, monitor call stack transitions, and dissect memory allocation in real-time.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="pt-6"
          >
            <Link 
              href="/learn"
              className="group relative inline-flex items-center justify-center px-7 py-3 bg-[#000000] border border-[#333333] hover:border-[#888888] text-white font-medium text-sm rounded-full transition-colors duration-200"
            >
              <span className="flex items-center gap-2">
                Launch Workspace
                <svg className="w-4 h-4 text-neutral-500 group-hover:text-white transition-all duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </span>
            </Link>
          </motion.div>
        </div>

        {/* Right: Highly Precise Interactive Mockup */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, rotateX: 5, y: 20 }}
          animate={{ opacity: 1, scale: 1, rotateX: 0, y: 0 }}
          transition={{ duration: 1.2, delay: 0.4, ease: "easeOut" }}
          style={{ perspective: 1200 }}
          className="flex-1 w-full max-w-md lg:max-w-xl relative mx-auto lg:mr-0 mt-10 lg:mt-0"
        >
          {/* Glassy Glow behind mockup */}
          <div className="absolute inset-0 bg-emerald-500/10 blur-[120px] rounded-full pointer-events-none" />
          
          {/* Mockup Container (Glassmorphism & Crisp Borders) */}
          <div className="relative bg-[#050505]/90 backdrop-blur-2xl border border-[#333333] rounded-xl overflow-hidden shadow-2xl ring-1 ring-white/5 flex flex-col h-[350px] lg:h-[420px]">
            {/* Mac Header */}
            <div className="h-10 bg-[#111111]/80 border-b border-[#222222] flex items-center px-4 gap-2 shrink-0">
              <div className="w-3 h-3 rounded-full bg-[#ff5f56] shadow-[0_0_8px_rgba(255,95,86,0.4)]" />
              <div className="w-3 h-3 rounded-full bg-[#ffbd2e] shadow-[0_0_8px_rgba(255,189,46,0.4)]" />
              <div className="w-3 h-3 rounded-full bg-[#27c93f] shadow-[0_0_8px_rgba(39,201,63,0.4)]" />
              <div className="mx-auto text-[11px] font-mono text-neutral-400 mr-12 tracking-wider flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                sandbox.js
              </div>
            </div>

            {/* Inner Grid */}
            <div className="flex-1 flex overflow-hidden">
              {/* Code Panel with Line Numbers */}
              <div className="flex-1 font-mono text-xs lg:text-sm leading-loose border-r border-[#222222] text-[#888888] relative bg-[#000000] py-4 overflow-hidden">
                {CODE_LINES.map(({ line, text }) => (
                  <div key={line} className={`flex px-2 relative transition-colors duration-300 ${activeLine === line ? 'bg-emerald-900/10' : ''}`}>
                    {/* Highlight Indicator */}
                    {activeLine === line && (
                      <motion.div 
                        layoutId="activeLineHighlight"
                        className="absolute left-0 top-0 bottom-0 w-[2px] bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.9)]"
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                      />
                    )}
                    <div className="w-8 text-right pr-3 select-none text-[#444444] border-r border-[#222222] mr-3">
                      {line}
                    </div>
                    <div className={`whitespace-pre transition-colors duration-300 ${activeLine === line ? 'text-white brightness-125' : ''}`}>
                      {text}
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Call Stack Panel */}
              <div className="w-40 lg:w-48 bg-[#0a0a0a]/90 flex flex-col border-l border-[#222222]/50">
                <div className="p-2.5 border-b border-[#222222] text-[10px] tracking-widest uppercase font-bold text-neutral-500 flex justify-between items-center">
                  <span>Call Stack</span>
                  <span className="bg-neutral-800 text-white px-1.5 rounded-sm">{activeStack.length}</span>
                </div>
                <div className="flex-1 p-3 flex flex-col-reverse justify-start gap-2 overflow-hidden relative">
                  
                  {/* Empty State */}
                  <AnimatePresence>
                    {activeStack.length === 0 && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 flex items-center justify-center">
                        <span className="text-[10px] text-neutral-600 italic uppercase tracking-widest">Stack Empty</span>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <AnimatePresence mode="popLayout">
                    {activeStack.map((frame, index) => {
                      const isTop = index === activeStack.length - 1;
                      return (
                        <motion.div
                          key={frame.id}
                          layout
                          initial={{ opacity: 0, y: -15, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                          className={`p-2 border rounded-md text-[10px] lg:text-[11px] font-mono text-neutral-300 shadow-sm whitespace-nowrap overflow-hidden text-ellipsis transition-colors duration-300 ${
                            isTop 
                              ? 'bg-[#111111] border-emerald-500/40 shadow-[0_0_10px_rgba(16,185,129,0.1)]' 
                              : 'bg-[#000000] border-[#222222]'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            {isTop && <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />}
                            <span className={isTop ? 'text-emerald-50' : 'text-neutral-400'}>{frame.name}</span>
                          </div>
                        </motion.div>
                      );
                    })}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
