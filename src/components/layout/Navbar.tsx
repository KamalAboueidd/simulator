'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import { ThemeToggle } from '@/components/ThemeToggle';
import { BookOpen, Code, Briefcase } from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();

  const navLinks = [
    { name: 'Learn', path: '/learn', icon: BookOpen },
    { name: 'Simulator', path: '/simulator', icon: Code },
    { name: 'Interview', path: '/interview', icon: Briefcase },
  ];

  const isLanding = pathname === '/';

  return (
    <>
      {/* Top Navbar (Desktop Only) */}
      <header className={`hidden md:block z-50 w-full ${isLanding ? 'absolute top-0 left-0 bg-transparent border-transparent' : 'sticky top-0 backdrop-blur-md border-b border-neutral-200 dark:border-[#222222] bg-white/80 dark:bg-[#000000]/80'}`}>
        <div className="flex h-14 items-center justify-between px-4 md:px-6 w-full">
          {/* Logo & Brand */}
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center gap-2 transition-opacity hover:opacity-80">
              <div className="relative w-7 h-7 flex items-center justify-center rounded-full overflow-hidden border border-[#333333] shadow-sm">
                <Image src="/logo.png" alt="JS-Mastery Logo" fill sizes="32px" className="object-cover" />
              </div>
              <span className={`font-bold text-sm tracking-tight ${isLanding ? 'text-[#eaeaea]' : 'text-neutral-900 dark:text-[#eaeaea]'}`}>JS-Mastery</span>
            </Link>
            
            {!isLanding && (
              <>
                <div className="hidden md:block w-px h-4 bg-neutral-200 dark:bg-[#333333]" />
                
                {/* Main Navigation (Desktop) */}
                <nav className="hidden md:flex items-center gap-1">
                  {navLinks.map((link) => {
                    const isActive = pathname.startsWith(link.path);
                    const Icon = link.icon;
                    return (
                      <Link
                        key={link.path}
                        href={link.path}
                        className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
                          isActive 
                            ? 'text-neutral-900 dark:text-white'
                            : 'text-neutral-600 hover:text-neutral-900 dark:text-[#a1a1a1] dark:hover:text-white'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        {link.name}
                      </Link>
                    );
                  })}
                </nav>
              </>
            )}
          </div>

          <div className="flex items-center gap-3 md:gap-4">
            {!isLanding && <ThemeToggle />}
          </div>
        </div>
      </header>

      {/* Mobile Bottom Navigation Bar (Hidden on landing page) */}
      {pathname !== '/' && (
        <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 border-t border-neutral-200 dark:border-[#222222] bg-white dark:bg-[#000000] pb-safe">
          <div className="flex items-center justify-around h-16 px-1">
            {navLinks.map((link) => {
              const isActive = pathname.startsWith(link.path);
              const Icon = link.icon;
              return (
                <Link
                  key={link.path}
                  href={link.path}
                  className={`flex flex-col items-center justify-center w-full h-full gap-1 transition-colors ${
                    isActive
                      ? 'text-emerald-600 dark:text-emerald-500'
                      : 'text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${isActive ? 'animate-pulse' : ''}`} />
                  <span className="text-[10px] font-semibold tracking-wide uppercase">{link.name}</span>
                </Link>
              );
            })}
            
            {/* Theme Toggle (Mobile) */}
            <div className="flex flex-col items-center justify-center h-full gap-1 scale-[0.85] sm:scale-100 origin-right">
              <ThemeToggle />
            </div>
          </div>
        </nav>
      )}
    </>
  );
}
