'use client';

import React from 'react';
import { ThemeToggle } from '@/components/ThemeToggle';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';

interface NavigationData {
  prev: { title: string; url: string } | null;
  next: { title: string; url: string } | null;
}

interface DocumentationPanelProps {
  children: React.ReactNode;
  frontmatter: any;
  navigation: NavigationData;
}

export default function DocumentationPanel({ children, frontmatter, navigation }: DocumentationPanelProps) {
  return (
    <article className="flex-1 min-h-0 bg-white dark:bg-[#000000] border-r border-neutral-200 dark:border-[#111111] overflow-y-auto w-full scroll-smooth">
      <div className="p-8 lg:px-16 lg:py-24 max-w-[800px] mx-auto w-full pb-32">
        
        {/* Navigation Breadcrumbs / Meta */}
        <div className="flex items-center gap-2 text-[12px] font-medium text-neutral-500 mb-6 uppercase tracking-wider">
          <span>JavaScript</span>
          <span>&rarr;</span>
          <span>{frontmatter.category}</span>
          {frontmatter.difficulty && (
            <>
              <span className="mx-2 px-2 py-0.5 rounded-full bg-neutral-100 dark:bg-neutral-800">
                {frontmatter.difficulty}
              </span>
            </>
          )}
        </div>
        
        <div className="prose prose-neutral dark:prose-invert max-w-none prose-headings:tracking-tight prose-a:text-blue-600 dark:prose-a:text-blue-400">
          {children}
        </div>
        
        {/* Next / Previous Navigation */}
        <div className="mt-20 pt-8 border-t border-neutral-200 dark:border-[#222222] flex flex-col md:flex-row gap-4 justify-between items-center">
          {navigation.prev ? (
            <Link href={navigation.prev.url} className="group flex flex-col items-start p-4 w-full md:w-[48%] rounded-xl border border-neutral-200 dark:border-[#222222] hover:border-emerald-500 dark:hover:border-emerald-500 bg-neutral-50 dark:bg-[#0a0a0a] transition-all">
              <span className="text-[11px] uppercase tracking-wider text-neutral-500 mb-1 flex items-center gap-1">
                <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" /> Previous
              </span>
              <span className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 line-clamp-1">{navigation.prev.title}</span>
            </Link>
          ) : (
            <div className="w-full md:w-[48%]"></div>
          )}
          
          {navigation.next ? (
            <Link href={navigation.next.url} className="group flex flex-col items-end text-right p-4 w-full md:w-[48%] rounded-xl border border-neutral-200 dark:border-[#222222] hover:border-emerald-500 dark:hover:border-emerald-500 bg-neutral-50 dark:bg-[#0a0a0a] transition-all">
              <span className="text-[11px] uppercase tracking-wider text-neutral-500 mb-1 flex items-center gap-1">
                Next <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </span>
              <span className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 line-clamp-1">{navigation.next.title}</span>
            </Link>
          ) : (
            <div className="w-full md:w-[48%]"></div>
          )}
        </div>

        {/* Mobile-Only Footer (Scrolls with content) */}
        <div className="md:hidden mt-12 pt-4 flex items-center justify-between pb-12">
          <span className="text-[12px] text-neutral-500 dark:text-[#888888]">
            Developed by <a href="mailto:kamalaboueidd@gmail.com" className="text-neutral-900 dark:text-[#eaeaea] hover:underline font-medium">KAA</a>
          </span>
          <ThemeToggle />
        </div>
      </div>
    </article>
  );
}
