'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import { ThemeToggle } from '@/components/ThemeToggle';

export default function Navbar() {
  const pathname = usePathname();

  const navLinks = [
    { name: 'Learn', path: '/learn' },
    { name: 'Simulator', path: '/simulator' },
    { name: 'Interview', path: '/interview' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-neutral-200 dark:border-[#222222] bg-white/80 dark:bg-[#000000]/80 backdrop-blur-md">
      <div className="flex h-14 items-center justify-between px-4 md:px-6 w-full">
        {/* Logo & Brand */}
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2 transition-opacity hover:opacity-80">
            <div className="relative w-6 h-6 flex items-center justify-center rounded-sm overflow-hidden border border-neutral-200 dark:border-[#333333]">
              <Image src="/logo.png" alt="JS-Mastery Logo" fill className="object-cover" />
            </div>
            <span className="font-bold text-sm tracking-tight text-neutral-900 dark:text-[#eaeaea]">JS-Mastery</span>
          </Link>
          
          <div className="hidden md:block w-px h-4 bg-neutral-200 dark:bg-[#333333]" />
          
          {/* Main Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = pathname.startsWith(link.path);
              return (
                <Link
                  key={link.path}
                  href={link.path}
                  className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-neutral-100 text-neutral-900 dark:bg-[#111111] dark:text-white'
                      : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-50 dark:text-[#a1a1a1] dark:hover:text-white dark:hover:bg-[#111111]'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Right side controls */}
        <div className="flex items-center gap-3 md:gap-4">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
