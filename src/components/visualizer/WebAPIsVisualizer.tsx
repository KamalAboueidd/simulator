import React from 'react';
import { WebAPI } from '@/types/engine';
import { motion, AnimatePresence } from 'framer-motion';

interface WebAPIsVisualizerProps {
  webAPIs?: WebAPI[];
  virtualTime?: number;
}

export default function WebAPIsVisualizer({ webAPIs = [], virtualTime = 0 }: WebAPIsVisualizerProps) {
  return (
    <div className="flex-1 flex flex-col h-full bg-transparent">
      <div className="flex-1 overflow-y-auto hide-scrollbar">
        <div className="flex flex-col gap-2">
          <AnimatePresence mode="popLayout">
            {webAPIs.length === 0 ? (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-xs text-neutral-400 italic text-center py-4">
                No pending Web APIs
              </motion.div>
            ) : (
              webAPIs.map((timer) => {
                const remaining = Math.max(0, (timer.expiresAt || 0) - virtualTime);
                return (
                  <motion.div
                    key={timer.id}
                    initial={{ opacity: 0, x: -20, scale: 0.95 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: 20, scale: 0.95 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                    className="bg-white dark:bg-[#111111] border-l-4 border-l-amber-500 border border-neutral-200 dark:border-neutral-800 p-2 rounded-md shadow-sm flex flex-col gap-1 relative overflow-hidden"
                  >
                    <div className="flex justify-between items-start z-10">
                      <span className="text-xs font-semibold text-amber-700 dark:text-amber-400 font-mono">{timer.type}</span>
                      <span className="text-[9px] text-neutral-500 font-mono bg-amber-50 dark:bg-amber-900/30 px-1.5 py-0.5 rounded">API</span>
                    </div>
                    <div className="flex justify-between items-center z-10 mt-0.5">
                      {timer.callbackNode?.loc?.start?.line && (
                        <span className="text-[10px] text-neutral-500 font-mono">Ln {timer.callbackNode.loc.start.line}</span>
                      )}
                      <span className="text-[10px] font-mono text-amber-600 dark:text-amber-500 font-medium ml-auto">
                        {remaining}ms remaining
                      </span>
                    </div>
                  </motion.div>
                );
              })
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
