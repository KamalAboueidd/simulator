'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Code } from 'lucide-react';

const GithubIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

export default function Navbar() {
  const pathname = usePathname();

  const navLinks = [
    { name: 'Simulator', path: '/simulator', icon: Code },
  ];

  const isLanding = pathname === '/';

  return (
    <>
      {/* Top Navbar */}
      <header className={`block z-50 w-full ${isLanding ? 'absolute top-0 left-0 bg-transparent border-transparent' : 'sticky top-0 backdrop-blur-md border-b border-neutral-200 dark:border-[#222222] bg-white/80 dark:bg-[#000000]/80'}`}>
        <div className="flex h-14 items-center justify-between px-4 md:px-6 w-full">
          {/* Logo & Brand */}
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center ml-4 md:ml-8">
              <Image src="/logo-js.png" alt="JS-Mastery Logo" width={56} height={56} className="object-contain" />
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

          <div className="flex items-center gap-3 md:gap-4 mr-4 md:mr-8">
            <a
              href="https://github.com/KamalAboueidd"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Star repo on GitHub"
              className="inline-flex items-center gap-2 text-sm font-sans font-medium tracking-tight text-neutral-400 hover:text-[#F7DF1E] transition-colors"
            >
              <span>Star repo</span>
              <GithubIcon className="w-5 h-5" />
            </a>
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
