'use client';

import React from 'react';
import { useSearchParams } from 'next/navigation';

function CodeExample({ code, title, onTryIt }: { code: string, title?: string, onTryIt: (code: string) => void }) {
  return (
    <div className="my-8 border border-neutral-200 dark:border-[#333333] rounded-lg overflow-hidden bg-white dark:bg-[#000000]">
      {title && <div className="px-4 py-2.5 border-b border-neutral-200 dark:border-[#333333] text-[13px] font-medium text-neutral-600 dark:text-[#a1a1a1] bg-neutral-50 dark:bg-[#0a0a0a]">{title}</div>}
      <div className="p-4 font-mono text-[13px] text-neutral-800 dark:text-[#eaeaea] whitespace-pre text-left overflow-x-auto leading-relaxed">
        {code}
      </div>
      <div className="p-3 bg-neutral-50 dark:bg-[#0a0a0a] border-t border-neutral-200 dark:border-[#333333] flex justify-between items-center">
        <span className="text-[12px] text-neutral-500 dark:text-[#666666]">Interactive JS Engine</span>
        <button onClick={() => onTryIt(code)} className="group px-3 py-1.5 bg-black dark:bg-white text-white dark:text-black text-[13px] font-medium rounded-md transition-colors flex items-center gap-2 hover:bg-neutral-800 dark:hover:bg-[#e1e1e1]">
          Run in Engine
          <svg className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
        </button>
      </div>
    </div>
  );
}

function InlineCode({ children }: { children: React.ReactNode }) {
  return (
    <code className="px-1.5 py-0.5 rounded-md bg-neutral-100 dark:bg-[#111111] border border-neutral-200 dark:border-[#333333] text-[13px] text-neutral-900 dark:text-[#eaeaea] font-mono">
      {children}
    </code>
  );
}

function InfoAlert({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-8 p-4 border border-neutral-200 dark:border-[#333333] rounded-lg bg-neutral-50 dark:bg-[#0a0a0a] flex gap-3">
      <svg className="w-5 h-5 text-neutral-500 dark:text-[#888888] shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
      <div className="text-[14px] text-neutral-600 dark:text-[#a1a1a1] leading-relaxed">
        {children}
      </div>
    </div>
  );
}

export default function DocumentationPanel({ onTryIt }: { onTryIt: (code: string) => void }) {
  const searchParams = useSearchParams();
  const moduleId = searchParams.get('module') || 'context';

  const contentMap: Record<string, { title: string; content: React.ReactNode }> = {
    context: {
      title: 'Execution Context',
      content: (
        <div className="space-y-6">
          <p className="text-[15px] leading-[28px] text-neutral-600 dark:text-[#a1a1a1]">
            Everything in JavaScript happens inside an <strong className="text-neutral-900 dark:text-[#eaeaea]">Execution Context</strong>. 
            You can think of it as a localized environment in which JavaScript code is evaluated and executed. Understanding this concept is critical for mastering how the V8 engine operates under the hood.
          </p>
          
          <h2 className="text-xl font-semibold mt-12 mb-4 text-neutral-900 dark:text-[#eaeaea]">Two Phases of Execution</h2>
          
          <p className="text-[15px] leading-[28px] text-neutral-600 dark:text-[#a1a1a1]">
            When the JavaScript engine begins executing your code, it does not just run it line by line immediately. Instead, it creates the execution context in two distinct phases:
          </p>

          <ol className="list-decimal pl-5 space-y-4 text-[15px] text-neutral-600 dark:text-[#a1a1a1] marker:text-neutral-400 dark:marker:text-[#666]">
            <li>
              <strong className="text-neutral-900 dark:text-[#eaeaea]">Memory Creation Phase:</strong> In this initial pass, the engine scans the code and allocates memory space for variables and functions. Variables declared with <InlineCode>var</InlineCode> are initialized with <InlineCode>undefined</InlineCode>, while functions are stored in their entirety.
            </li>
            <li>
              <strong className="text-neutral-900 dark:text-[#eaeaea]">Code Execution Phase:</strong> Once memory is allocated, the engine runs through the code a second time, this time executing it line by line and assigning actual values to the variables in memory.
            </li>
          </ol>

          <InfoAlert>
            This two-phase process is exactly why you can invoke a function in JavaScript before you physically write its declaration in the file. This behavior is commonly referred to as <strong>Hoisting</strong>.
          </InfoAlert>
          
          <CodeExample 
            title="Global Execution Context Example"
            code={`const n = 2;\n\nfunction square(num) {\n  return num * num;\n}\n\nconst square2 = square(n);`}
            onTryIt={onTryIt}
          />
        </div>
      ),
    },
    hoisting: {
      title: 'Hoisting',
      content: (
        <div className="space-y-6">
          <p className="text-[15px] leading-[28px] text-neutral-600 dark:text-[#a1a1a1]">
            <strong className="text-neutral-900 dark:text-[#eaeaea]">Hoisting</strong> is a JavaScript mechanism where variable and function declarations are moved to the top of their respective scopes before code execution.
          </p>
          
          <h2 className="text-xl font-semibold mt-12 mb-4 text-neutral-900 dark:text-[#eaeaea]">Variable Hoisting</h2>
          
          <p className="text-[15px] leading-[28px] text-neutral-600 dark:text-[#a1a1a1]">
            When using <InlineCode>var</InlineCode>, the variable is hoisted and initialized with <InlineCode>undefined</InlineCode>. However, variables declared with <InlineCode>let</InlineCode> and <InlineCode>const</InlineCode> are hoisted but <em>not</em> initialized. They are placed in a "Temporal Dead Zone" (TDZ) until the engine evaluates their assignment.
          </p>

          <CodeExample 
            title="Temporal Dead Zone vs Var"
            code={`console.log(myVar); // Outputs: undefined\nvar myVar = 5;\n\nhello(); // Outputs: "world"\nfunction hello() {\n  return "world";\n}\n\n// console.log(myLet); // ReferenceError\n// let myLet = 10;`}
            onTryIt={onTryIt}
          />
        </div>
      ),
    },
    callstack: {
      title: 'The Call Stack',
      content: (
        <div className="space-y-6">
          <p className="text-[15px] leading-[28px] text-neutral-600 dark:text-[#a1a1a1]">
            The <strong className="text-neutral-900 dark:text-[#eaeaea]">Call Stack</strong> maintains the order of execution of execution contexts. It is a data structure that works on the LIFO (Last In, First Out) principle.
          </p>
          
          <p className="text-[15px] leading-[28px] text-neutral-600 dark:text-[#a1a1a1]">
            Whenever a function is invoked, a new execution context is created for that function and pushed to the top of the Call Stack. The engine executes the function at the top of the stack. Once the function completes, its context is popped off the stack, and execution resumes where it left off in the context below it.
          </p>

          <InfoAlert>
            If the call stack grows larger than the allocated memory space (e.g., due to an infinite recursive function), it results in a <strong>Stack Overflow</strong> error.
          </InfoAlert>

          <CodeExample 
            title="Stack Push & Pop Flow"
            code={`function first() {\n  second();\n  console.log("First complete");\n}\n\nfunction second() {\n  console.log("Second complete");\n}\n\nfirst();`}
            onTryIt={onTryIt}
          />
        </div>
      ),
    },
    closures: {
      title: 'Closures',
      content: (
        <div className="space-y-6">
          <p className="text-[15px] leading-[28px] text-neutral-600 dark:text-[#a1a1a1]">
            A <strong className="text-neutral-900 dark:text-[#eaeaea]">closure</strong> is the combination of a function bundled together (enclosed) with references to its surrounding state (the lexical environment).
          </p>
          
          <p className="text-[15px] leading-[28px] text-neutral-600 dark:text-[#a1a1a1]">
            In other words, a closure gives you access to an outer function's scope from an inner function. In JavaScript, closures are created every time a function is created, at function creation time.
          </p>

          <h2 className="text-xl font-semibold mt-12 mb-4 text-neutral-900 dark:text-[#eaeaea]">Data Privacy</h2>
          <p className="text-[15px] leading-[28px] text-neutral-600 dark:text-[#a1a1a1]">
            Closures are frequently used to create private variables or functions. By exposing only the inner function, you prevent external access to the variables defined in the outer function.
          </p>

          <CodeExample 
            title="Lexical Scope Memory & Privacy"
            code={`function makeCounter() {\n  let count = 0; // Private variable\n  return function() {\n    count++;\n    return count;\n  }\n}\n\nconst counter = makeCounter();\nconsole.log(counter()); // 1\nconsole.log(counter()); // 2`}
            onTryIt={onTryIt}
          />
        </div>
      ),
    }
  };

  const data = contentMap[moduleId] || contentMap['context'];

  return (
    <article className="flex flex-col h-full bg-white dark:bg-[#000000] border-r border-neutral-200 dark:border-[#111111] overflow-y-auto w-full">
      <div className="p-8 lg:px-16 lg:py-24 max-w-[800px] mx-auto w-full">
        
        <h1 className="text-[32px] font-bold tracking-tight mb-10 text-neutral-900 dark:text-[#eaeaea]">
          {data.title}
        </h1>

        <div>
          {data.content}
        </div>
      </div>
    </article>
  );
}
