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
    return <div className="w-[88px] h-[32px] bg-[var(--surface)] rounded-full border border-[var(--border)]" />;
  }

  return (
    <div className="flex items-center gap-0.5 p-0.5 bg-[var(--surface)] border border-[var(--border)] rounded-full">
      <button
        onClick={() => setTheme('system')}
        title="System"
        className={`p-1.5 rounded-full cursor-pointer ${theme === 'system' ? 'bg-[var(--accent)] text-[var(--on-accent)]' : 'text-[var(--text-muted)] hover:text-[var(--text)]'}`}
      >
        <Monitor className="w-3.5 h-3.5" />
      </button>
      <button
        onClick={() => setTheme('light')}
        title="Light"
        className={`p-1.5 rounded-full cursor-pointer ${theme === 'light' ? 'bg-[var(--accent)] text-[var(--on-accent)]' : 'text-[var(--text-muted)] hover:text-[var(--text)]'}`}
      >
        <Sun className="w-3.5 h-3.5" />
      </button>
      <button
        onClick={() => setTheme('dark')}
        title="Dark"
        className={`p-1.5 rounded-full cursor-pointer ${theme === 'dark' ? 'bg-[var(--accent)] text-[var(--on-accent)]' : 'text-[var(--text-muted)] hover:text-[var(--text)]'}`}
      >
        <Moon className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
