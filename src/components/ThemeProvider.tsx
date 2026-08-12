'use client';

import * as React from 'react';
import { ThemeProvider as NextThemesProvider } from 'next-themes';

// Suppress the React 19 "script tag" warning from next-themes
if (typeof window !== 'undefined' && process.env.NODE_ENV === 'development') {
  const orig = console.error;
  console.error = (...args: unknown[]) => {
    if (typeof args[0] === 'string' && args[0].includes('Encountered a script tag')) {
      return;
    }
    // Suppress Monaco Editor 'Canceled' errors during fast refresh/unmount
    if (args[0] && typeof args[0] === 'object' && (args[0] as any).message === 'Canceled') {
      return;
    }
    if (typeof args[0] === 'string' && args[0].includes('Canceled')) {
      return;
    }
    // If the error is a plain object, Next.js overlay shows "[object Object]".
    // We convert it to an Error with JSON so we can read its contents.
    if (args[0] && typeof args[0] === 'object' && !(args[0] instanceof Error)) {
      try {
        args[0] = new Error('Object Error: ' + JSON.stringify(args[0]));
      } catch (e) {
        args[0] = new Error('Object Error (Unserializable)');
      }
    }
    orig.apply(console, args);
  };
}

export function ThemeProvider({ children, ...props }: React.ComponentProps<typeof NextThemesProvider>) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
}
