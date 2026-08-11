'use client';

import React, { useState, useEffect } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isLoading, setIsLoading] = useState(true); // Initial load is true

  useEffect(() => {
    // Whenever pathname or searchParams change, trigger the loader
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1200); // 1.2 seconds delay

    return () => clearTimeout(timer);
  }, [pathname, searchParams]);

  return (
    <>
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
