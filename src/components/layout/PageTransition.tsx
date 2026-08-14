'use client';

import React, { useState, useEffect, Suspense, useCallback } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function RouteChangeTracker({ onStart }: { onStart: () => void }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    return onStart();
  }, [pathname, searchParams, onStart]);

  return null;
}

export default function PageTransition({ children }: { children: React.ReactNode }) {
  const [isLoading, setIsLoading] = useState(true); // Initial load is true

  const handleRouteChange = useCallback(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
      // Scroll to top smoothly AFTER the page content is revealed
      if (typeof window !== 'undefined') {
        // Use a tiny delay to ensure DOM has updated before scrolling
        setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 50);
      }
    }, 1200); // 1.2 seconds delay

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <Suspense fallback={null}>
        <RouteChangeTracker onStart={handleRouteChange} />
      </Suspense>
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-white dark:bg-[#000000]"
          >
            <Loader2 className="w-10 h-10 animate-spin text-black dark:text-white" />
          </motion.div>
        )}
      </AnimatePresence>
      {children}
    </>
  );
}
