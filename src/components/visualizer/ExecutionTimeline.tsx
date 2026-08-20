import React, { useEffect, useRef } from 'react';
import { EngineHistoryItem } from '@/hooks/useJSEngine';
import { Trash2 } from 'lucide-react';

interface ExecutionTimelineProps {
  history: EngineHistoryItem[];
  activeIndex: number;
  historyLength: number;
  jumpToStep: (index: number) => void;
  reset: () => void;
}

function getEventDescription(item: EngineHistoryItem): string {
  const event = item.event;
  if (!event) return 'Unknown Event';

  switch (event.type) {
    case 'INIT': return 'Global Start';
    case 'COMPLETE': return 'Finished';
    case 'CONSOLE_OUTPUT': {
       const logs = item.snapshot.state.consoleOutput;
       const lastLog = logs[logs.length - 1];
       if (lastLog) {
         return `console.${lastLog.method}(${lastLog.values.map(v => typeof v === 'string' ? `"${v}"` : String(v)).join(', ')})`;
       }
       return 'Console Output';
    }
    case 'WEB_API_REGISTERED': return 'Timer Registered';
    case 'WEB_API_COMPLETED': return 'Timer Completed';
    case 'MICROTASK_ENQUEUED': return 'Promise Callback Queued';
    case 'MICROTASK_STARTED': return 'Microtask Picked';
    case 'MICROTASK_COMPLETED': return 'Microtask Finished';
    case 'TASK_ENQUEUED': return 'Task Queued';
    case 'TASK_STARTED': return 'Task Picked';
    case 'TASK_COMPLETED': return 'Task Finished';
    case 'EVENT_LOOP_CHECK': return 'Event Loop Check';
    case 'EVENT_LOOP_PICK_MICROTASK': return 'Microtask Picked';
    case 'EVENT_LOOP_PICK_TASK': return 'Task Picked';
    case 'CALL_STACK_PUSH': {
       const stack = item.snapshot.state.callStack;
       const top = stack[stack.length - 1];
       return `Call: ${top ? top.functionName : 'Anonymous'}`;
    }
    case 'CALL_STACK_POP': return 'Function Return';
    case 'EXECUTION_CONTEXT_CREATED': return 'Context Created';
    case 'EXECUTION_CONTEXT_DESTROYED': return 'Context Destroyed';
    case 'HEAP_ALLOCATE': return 'Heap Allocation';
    case 'HEAP_UPDATE': return 'Heap Updated';
    case 'VARIABLE_DECLARED': return 'Var Declared';
    case 'VARIABLE_UPDATED': return 'Var Updated';
    case 'FUNCTION_CALL': return 'Function Call';
    case 'FUNCTION_RETURN': return 'Function Return';
    case 'RUNTIME_ERROR': return 'Runtime Error';
    case 'STEP': return 'Execution Step';
    default: {
      // Graceful fallback: Capitalize first letter of each word
      return (event.type as string).replace(/_/g, ' ').toLowerCase().replace(/\b\w/g, (c: string) => c.toUpperCase());
    }
  }
}

export default function ExecutionTimeline({ history, activeIndex, historyLength, jumpToStep, reset }: ExecutionTimelineProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to active item
  useEffect(() => {
    if (scrollRef.current) {
      const activeElement = scrollRef.current.children[activeIndex] as HTMLElement;
      if (activeElement) {
        activeElement.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
    }
  }, [activeIndex]);

  return (
    <div className="h-[130px] md:h-[160px] shrink-0 bg-white dark:bg-[#000000] border border-neutral-200 dark:border-[#222222] rounded-xl overflow-hidden shadow-sm flex flex-col relative">
      <div className="bg-neutral-100 dark:bg-[#111111] px-4 py-2 border-b border-neutral-200 dark:border-[#222222] flex justify-between items-center shrink-0">
        <h3 className="text-xs font-semibold capitalize tracking-widest text-neutral-600 dark:text-neutral-400">Execution Timeline</h3>
        <div className="flex items-center gap-3">
          <span className="text-[10px] text-neutral-500 font-mono">STEP {activeIndex + 1} / {historyLength}</span>
          <button 
            onClick={reset}
            disabled={historyLength === 0}
            className={`flex items-center justify-center p-1 rounded transition-colors ${
              historyLength === 0 
                ? 'text-neutral-300 dark:text-[#333333] cursor-not-allowed' 
                : 'text-neutral-500 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-200 dark:hover:bg-[#222222]'
            }`}
            title="Clear Timeline"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>
      <div className="flex-1 overflow-x-auto overflow-y-hidden custom-scrollbar p-2 md:px-4 md:pt-4 md:pb-5">
          {historyLength === 0 ? (
            <div className="text-xs text-neutral-500 italic h-full flex items-center">No execution history yet. Run the code.</div>
          ) : (
            <div ref={scrollRef} className="flex items-center gap-2 w-max h-full">
            {history.map((item, index) => {
              const isActive = index === activeIndex;
              const isFuture = index > activeIndex;
              
              const description = getEventDescription(item);
              const loc = item.event?.sourceLocation;
              
              return (
                <button
                  key={index}
                  onClick={() => jumpToStep(index)}
                  className={`flex flex-col min-w-[120px] md:min-w-[125px] max-w-[160px] h-full p-1.5 md:p-2.5 rounded-md border text-left transition-all ${
                    isActive 
                      ? 'bg-emerald-500/10 border-emerald-500 ring-1 ring-emerald-500 shadow-sm' 
                      : isFuture 
                        ? 'bg-transparent border-neutral-200 dark:border-[#333333] opacity-50 hover:opacity-100' 
                        : 'bg-neutral-50 dark:bg-[#111111] border-neutral-200 dark:border-[#222222] hover:border-emerald-500/50'
                  }`}
                >
                  <div className="flex justify-between items-center w-full mb-1 md:mb-1.5">
                     <span className={`text-[10px] font-mono font-semibold ${isActive ? 'text-emerald-500' : 'text-neutral-500'}`}>
                       {String(index + 1).padStart(2, '0')}
                     </span>
                     <span className="text-[9px] text-neutral-400 font-mono">
                       {item.snapshot.state.virtualTime}ms
                     </span>
                  </div>
                  
                  <span className={`text-[10px] leading-tight font-semibold truncate w-full block ${isActive ? 'text-emerald-600 dark:text-emerald-400' : 'text-neutral-700 dark:text-neutral-300'}`} title={description}>
                    {description}
                  </span>
                  
                  <div className="mt-auto pt-1 flex justify-between items-center w-full gap-2 overflow-hidden">
                    <span className="text-[8px] text-neutral-500 truncate flex-1" title={item.event?.type}>
                      {item.event?.type}
                    </span>
                    {loc && (
                      <span className="text-[8px] text-neutral-400 whitespace-nowrap shrink-0">
                        Ln {loc.line}
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
