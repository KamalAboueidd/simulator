import React from 'react';
import { RuntimeEvent } from '@/types/engine';
import { EngineHistoryItem } from '@/hooks/useJSEngine';
import { motion } from 'framer-motion';

interface EventLoopGraphicProps {
  history: EngineHistoryItem[];
  activeIndex: number;
  callStackLength: number;
}

export default function EventLoopGraphic({ history, activeIndex, callStackLength }: EventLoopGraphicProps) {
  const currentEvent = history[activeIndex]?.event;
  const currentType = currentEvent?.type;

  let status = 'IDLE';

  if (currentType === 'COMPLETE') status = 'COMPLETE';
  else if (currentType === 'EVENT_LOOP_CHECK') status = 'CHECKING_QUEUES';
  else if (currentType === 'MICROTASK_STARTED') status = 'PICKING_MICROTASK';
  else if (currentType === 'TASK_STARTED') status = 'PICKING_MACROTASK';
  else if (callStackLength > 0) {
    // Find what started the current execution by looking backwards
    for (let i = activeIndex; i >= 0; i--) {
      const type = history[i]?.event?.type;
      if (type === 'MICROTASK_STARTED') { status = 'RUNNING_MICROTASK'; break; }
      if (type === 'TASK_STARTED') { status = 'RUNNING_MACROTASK'; break; }
      if (type === 'INIT') { status = 'RUNNING_SYNC_CODE'; break; }
    }
  }

  const isActive = status !== 'IDLE' && status !== 'COMPLETE';
  const isComplete = status === 'COMPLETE';

  let statusText = 'Event\nLoop';
  if (status === 'CHECKING_QUEUES') statusText = 'Checking\nQueues';
  else if (status === 'PICKING_MICROTASK') statusText = 'Picking\nMicrotask';
  else if (status === 'PICKING_MACROTASK') statusText = 'Picking\nMacrotask';
  else if (status === 'RUNNING_MICROTASK') statusText = 'Running\nMicrotask';
  else if (status === 'RUNNING_MACROTASK') statusText = 'Running\nTask';
  else if (status === 'RUNNING_SYNC_CODE') statusText = 'Running\nSync Code';
  else if (status === 'COMPLETE') statusText = 'Execution\nComplete';

  return (
    <div className="flex-[1] bg-white dark:bg-[#000000] border border-neutral-200 dark:border-[#222222] rounded-xl overflow-hidden shadow-sm flex flex-col items-center justify-center p-4 min-h-[160px]">
      <div className="relative w-28 h-28 flex items-center justify-center">
         {/* Dashed spinning border */}
         <div 
           className={`absolute inset-0 border-4 border-dashed rounded-full transition-colors duration-300 ${
             isActive ? 'border-emerald-500' : isComplete ? 'border-neutral-500' : 'border-emerald-500/30'
           }`}
           style={{
             animation: `spin ${isActive ? '2s' : '8s'} linear infinite`,
           }}
         />
         
         {/* Inner glowing pulse when active */}
         {isActive && (
           <motion.div 
             className="absolute inset-0 rounded-full bg-emerald-500/20 z-0"
             animate={{ scale: [1, 1.1, 1] }}
             transition={{ repeat: Infinity, duration: 1 }}
           />
         )}

         {/* Center Text */}
         <div className="absolute inset-2 rounded-full bg-white dark:bg-[#0a0a0a] z-0 flex items-center justify-center shadow-inner border border-neutral-100 dark:border-transparent">
            <span className={`text-[10px] font-bold uppercase text-center z-10 transition-colors ${
              isActive ? 'text-emerald-600 dark:text-emerald-400' : isComplete ? 'text-neutral-400 dark:text-neutral-500' : 'text-emerald-700/70 dark:text-emerald-600/70'
            }`}>
              {statusText.split('\n').map((line, i) => (
                <React.Fragment key={i}>
                  {line}
                  {i === 0 && <br/>}
                </React.Fragment>
              ))}
            </span>
         </div>
      </div>
    </div>
  );
}
