'use client';

import * as React from 'react';
import { useTheme } from 'next-themes';
import { Moon, Sun, Monitor } from 'lucide-react';

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="w-[88px] h-[32px] bg-neutral-100 dark:bg-[#111111] rounded-full border border-neutral-200 dark:border-[#222222]" />;
  }

  return (
    <div className="flex items-center gap-0.5 p-0.5 bg-neutral-100 dark:bg-[#111111] border border-neutral-200 dark:border-[#222222] rounded-full">
      <button
        onClick={() => setTheme('system')}
        title="System"
        className={`p-1.5 rounded-full transition-all ${theme === 'system' ? 'bg-white dark:bg-[#333333] text-neutral-900 dark:text-white shadow-sm' : 'text-neutral-400 hover:text-neutral-900 dark:hover:text-white'}`}
      >
        <Monitor className="w-3.5 h-3.5" />
      </button>
      <button
        onClick={() => setTheme('light')}
        title="Light"
        className={`p-1.5 rounded-full transition-all ${theme === 'light' ? 'bg-white dark:bg-[#333333] text-neutral-900 dark:text-white shadow-sm' : 'text-neutral-400 hover:text-neutral-900 dark:hover:text-white'}`}
      >
        <Sun className="w-3.5 h-3.5" />
      </button>
      <button
        onClick={() => setTheme('dark')}
        title="Dark"
        className={`p-1.5 rounded-full transition-all ${theme === 'dark' ? 'bg-white dark:bg-[#333333] text-neutral-900 dark:text-white shadow-sm' : 'text-neutral-400 hover:text-neutral-900 dark:hover:text-white'}`}
      >
        <Moon className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
