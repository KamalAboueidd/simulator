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
    <div className="h-[140px] md:h-[145px] shrink-0 bg-[var(--surface)] border border-[var(--border)] rounded-xl overflow-hidden flex flex-col relative">
      <div className="bg-[var(--surface)] px-4 py-2.5 border-b border-[var(--border)] flex justify-between items-center shrink-0">
        <h3 className="text-[15px] font-bold tracking-normal text-[var(--text)]">Execution Timeline</h3>
        <div className="flex items-center gap-3">
          <span className="text-xs text-[var(--text-muted)] font-mono font-semibold">STEP {activeIndex + 1} / {historyLength}</span>
          <button 
            onClick={reset}
            disabled={historyLength === 0}
            className="flex items-center justify-center p-1 rounded text-[var(--text-muted)] hover:text-[var(--text)] disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
            title="Clear Timeline"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
      <div className="flex-1 overflow-x-auto overflow-y-hidden p-2.5">
          {historyLength === 0 ? (
            <div className="text-sm font-medium text-[var(--text-muted)] h-full flex items-center justify-center">No execution history yet. Run the code.</div>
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
                  className={`flex flex-col min-w-[130px] max-w-[170px] h-full p-2.5 rounded-lg text-left cursor-pointer ${
                    isActive 
                      ? 'bg-[var(--surface-2)] border-2 border-[var(--accent)]' 
                      : isFuture 
                        ? 'bg-[var(--surface-2)] opacity-50' 
                        : 'bg-[var(--surface-2)]'
                  }`}
                >
                  <div className="flex justify-between items-center w-full mb-1">
                     <span className="text-xs font-mono font-semibold text-[var(--text-muted)]">
                       {String(index + 1).padStart(2, '0')}
                     </span>
                     <span className="text-xs text-[var(--text-muted)] font-mono font-medium">
                       {item.snapshot.state.virtualTime}ms
                     </span>
                  </div>
                  
                  <span className="text-xs leading-tight font-bold truncate w-full block text-[var(--text)]" title={description}>
                    {description}
                  </span>
                  
                  <div className="mt-auto pt-1 flex justify-between items-center w-full gap-2 overflow-hidden">
                    <span className="text-[11px] text-[var(--text-muted)] font-medium truncate flex-1" title={item.event?.type}>
                      {item.event?.type}
                    </span>
                    {loc && (
                      <span className="text-[11px] text-[var(--text-muted)] font-mono whitespace-nowrap shrink-0">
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
