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
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-sm font-medium text-[var(--text-muted)] text-center py-4">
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
                    className="bg-[var(--surface-2)] border border-[var(--border)] p-3 rounded-lg flex flex-col gap-1 relative overflow-hidden"
                  >
                    <div className="flex justify-between items-start z-10">
                      <span className="text-sm font-semibold text-[var(--text)] font-mono">{timer.type}</span>
                      <span className="text-xs text-[var(--text-muted)] font-mono font-semibold border border-[var(--border)] px-2 py-0.5 rounded-full">API</span>
                    </div>
                    <div className="flex justify-between items-center z-10 mt-0.5">
                      {timer.callbackNode?.loc?.start?.line && (
                        <span className="text-xs text-[var(--text-muted)] font-mono font-medium">Ln {timer.callbackNode.loc.start.line}</span>
                      )}
                      <span className="text-xs font-mono text-[var(--text-muted)] font-semibold ml-auto">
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
