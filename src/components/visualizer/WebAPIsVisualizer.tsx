import React from 'react';
import { WebAPITimer } from '@/types/engine';
import { motion, AnimatePresence } from 'framer-motion';

interface WebAPIsVisualizerProps {
  webAPIs?: WebAPITimer[];
}

export default function WebAPIsVisualizer({ webAPIs = [] }: WebAPIsVisualizerProps) {
  return (
    <div className="flex-1 flex flex-col h-full bg-white dark:bg-[#000000]">
      <div className="flex-1 p-3 overflow-y-auto min-h-0">
        <div className="flex flex-col gap-2">
          <AnimatePresence>
            {webAPIs.length === 0 ? (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-xs text-neutral-400 italic text-center py-4">
                No pending Web APIs
              </motion.div>
            ) : (
              webAPIs.map((timer) => (
                <motion.div
                  key={timer.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                  className="bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800/50 p-2.5 rounded-md flex justify-between items-center shadow-sm"
                >
                  <span className="text-xs font-medium text-orange-700 dark:text-orange-400 font-mono">{timer.type}</span>
                  <span className="text-[10px] text-orange-500/70">expires at {timer.expiresAt}ms</span>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
