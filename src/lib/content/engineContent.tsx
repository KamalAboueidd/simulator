import React from 'react';
import { ContentGeneratorArgs } from './types';

export const getEngineContent = ({ CodeExample, InlineCode, InfoAlert, onTryIt, imgBase }: ContentGeneratorArgs) => ({
  'garbage-collector': {
    title: 'Garbage Collector & Memory Management',
    content: (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold mt-8 mb-4 text-neutral-900 dark:text-[#eaeaea]">What is Memory Management?</h2>
        <p className="text-[15px] leading-[28px] text-neutral-600 dark:text-[#a1a1a1]">
          Low-level languages like C, have manual memory management primitives such as <InlineCode>malloc()</InlineCode> and <InlineCode>free()</InlineCode>. In contrast, JavaScript automatically allocates memory when objects are created and frees it when they are not used anymore. This process is called <strong>Garbage Collection (GC)</strong>.
        </p>
        
        <InfoAlert>
          Even though memory management is automatic, developers still need to understand it to avoid <strong>Memory Leaks</strong> — scenarios where a piece of memory is no longer needed by the application but cannot be returned to the operating system.
        </InfoAlert>

        <h2 className="text-2xl font-bold mt-12 mb-4 text-neutral-900 dark:text-[#eaeaea]">The Memory Lifecycle</h2>
        <p className="text-[15px] leading-[28px] text-neutral-600 dark:text-[#a1a1a1]">
          Regardless of the programming language, the memory life cycle is almost always the same:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-[15px] text-neutral-600 dark:text-[#a1a1a1] marker:text-neutral-400">
          <li><strong>Allocate</strong> the memory you need.</li>
          <li><strong>Use</strong> the allocated memory (read, write).</li>
          <li><strong>Release</strong> the allocated memory when it is not needed anymore.</li>
        </ul>

        <CodeExample 
          title="Memory Allocation in JS"
          code={`// 1. Allocate memory\nlet user = {\n  name: "John", // Allocates memory for a string\n  age: 30       // Allocates memory for a number\n};\n\n// 2. Use memory\nconsole.log(user.name);\n\n// 3. Release memory (Implicit)\nuser = null; // The object {name: "John", age: 30} is now unreachable. GC will clean it up.`}
          onTryIt={onTryIt}
        />

        <h2 className="text-2xl font-bold mt-12 mb-4 text-neutral-900 dark:text-[#eaeaea]">How does the Garbage Collector work?</h2>
        <p className="text-[15px] leading-[28px] text-neutral-600 dark:text-[#a1a1a1]">
          The main concept of garbage collection in JavaScript is <strong>Reachability</strong>. Simply put, "reachable" values are those that are accessible or usable somehow. They are guaranteed to be stored in memory.
        </p>

        <img src={`${imgBase}GrabageCollector.png`} alt="Garbage Collector" className="w-full rounded-lg border border-neutral-200 dark:border-[#333333] shadow-md my-8" />

        <h3 className="text-xl font-semibold mt-8 mb-4 text-neutral-900 dark:text-[#eaeaea]">The Mark-and-Sweep Algorithm</h3>
        <p className="text-[15px] leading-[28px] text-neutral-600 dark:text-[#a1a1a1]">
          Modern browsers use the <strong>Mark-and-Sweep</strong> algorithm. Here is how it works:
        </p>
        <ol className="list-decimal pl-5 space-y-2 text-[15px] text-neutral-600 dark:text-[#a1a1a1] marker:text-neutral-400">
          <li>The garbage collector takes "roots" (like the global <InlineCode>window</InlineCode> object) and <strong>marks</strong> (remembers) them.</li>
          <li>Then it visits and <strong>marks</strong> all references from them.</li>
          <li>Then it visits marked objects and marks <em>their</em> references. All visited objects are remembered, so as not to visit the same object twice.</li>
          <li>It repeats this until all reachable references are visited.</li>
          <li>All objects except marked ones are removed (<strong>swept</strong>).</li>
        </ol>
      </div>
    ),
  },
  'engine': {
    title: 'How JS works in Engine (V8)',
    content: (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold mt-8 mb-4 text-neutral-900 dark:text-[#eaeaea]">What is a JavaScript Engine?</h2>
        <p className="text-[15px] leading-[28px] text-neutral-600 dark:text-[#a1a1a1]">
          A JavaScript engine is a computer program that executes JavaScript code. The most well-known engine is Google's <strong>V8 Engine</strong>, which powers Google Chrome and Node.js. Other engines include SpiderMonkey (Firefox) and JavaScriptCore (Safari).
        </p>
        
        <img src={`${imgBase}javascript_enging.png`} alt="JS Engine" className="w-full rounded-lg border border-neutral-200 dark:border-[#333333] shadow-md my-8" />

        <h2 className="text-2xl font-bold mt-12 mb-4 text-neutral-900 dark:text-[#eaeaea]">The Compilation Pipeline</h2>
        <p className="text-[15px] leading-[28px] text-neutral-600 dark:text-[#a1a1a1]">
          JavaScript is often described as an interpreted language, but modern engines actually use <strong>Just-In-Time (JIT) Compilation</strong>. This means the code is compiled to machine code immediately before it is executed, combining the best of both interpretation and ahead-of-time compilation.
        </p>
        
        <img src={`${imgBase}Phases_Engine.png`} alt="Engine Phases" className="w-full rounded-lg border border-neutral-200 dark:border-[#333333] shadow-md my-8" />

        <ol className="list-decimal pl-5 space-y-4 text-[15px] text-neutral-600 dark:text-[#a1a1a1] marker:text-neutral-400">
          <li>
            <strong className="text-neutral-900 dark:text-[#eaeaea]">Parsing (AST):</strong> The source code is converted into an Abstract Syntax Tree (AST). The AST is a tree representation of the syntactic structure of the code.
          </li>
          <li>
            <strong className="text-neutral-900 dark:text-[#eaeaea]">Ignition (Interpreter):</strong> The AST is converted to Bytecode by the Ignition interpreter. This bytecode is executed immediately, which is great for fast startup times.
          </li>
          <li>
            <strong className="text-neutral-900 dark:text-[#eaeaea]">TurboFan (Optimizing Compiler):</strong> As the bytecode runs, the engine collects profiling data (identifying "hot" or frequently used functions). TurboFan takes this data and compiles the "hot" bytecode into highly optimized Machine Code.
          </li>
        </ol>

        <CodeExample 
          title="Optimization in Action"
          code={`// A function that is called thousands of times will be marked as "HOT"\n// and passed to the TurboFan compiler.\n\nfunction add(a, b) {\n  return a + b;\n}\n\nfor (let i = 0; i < 10000; i++) {\n  add(1, 2); // Engine learns that a and b are always numbers\n}\n\n// If we suddenly pass strings, the engine must "De-optimize"!\nadd("Hello", "World");`}
          onTryIt={onTryIt}
        />
        
        <InfoAlert>
          To write performant JavaScript, you should try to pass the same types of arguments to your functions. Changing types forces the engine to throw away its optimized Machine Code and fall back to slower Bytecode (De-optimization).
        </InfoAlert>
      </div>
    ),
  },
  'single-thread': {
    title: 'Single Thread & The Event Loop',
    content: (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold mt-8 mb-4 text-neutral-900 dark:text-[#eaeaea]">Is JavaScript really Single-Threaded?</h2>
        <p className="text-[15px] leading-[28px] text-neutral-600 dark:text-[#a1a1a1]">
          Yes! JavaScript itself is strictly single-threaded. This means it has exactly <strong>one Call Stack</strong> and can only do <strong>one thing at a time</strong>. If you run an infinite loop in JavaScript, the entire browser tab will freeze.
        </p>

        <h2 className="text-2xl font-bold mt-12 mb-4 text-neutral-900 dark:text-[#eaeaea]">How does Asynchronous Code Work?</h2>
        <p className="text-[15px] leading-[28px] text-neutral-600 dark:text-[#a1a1a1]">
          If JS is single-threaded, how can we fetch data from a server without freezing the page? The answer is the <strong>Browser Environment (Web APIs)</strong>. The browser provides additional threads (like Network requests, Timers) that run outside the JS Engine.
        </p>

        <img src={`${imgBase}THREAD_queu_stack.png`} alt="Thread, Queue, Stack" className="w-full rounded-lg border border-neutral-200 dark:border-[#333333] shadow-md my-8" />

        <ul className="list-disc pl-5 space-y-2 text-[15px] text-neutral-600 dark:text-[#a1a1a1] marker:text-neutral-400">
          <li><strong>Call Stack:</strong> Executes your synchronous JS code.</li>
          <li><strong>Web APIs:</strong> Browser features like <InlineCode>setTimeout</InlineCode>, DOM events, and Fetch API.</li>
          <li><strong>Callback Queue (Macrotask):</strong> Holds callbacks ready to be executed (like timer finishes).</li>
          <li><strong>Event Loop:</strong> The continuous process that checks if the Call Stack is empty. If it is, it pushes the first task from the Queue onto the Call Stack.</li>
        </ul>

        <CodeExample 
          title="Blocking vs Non-Blocking"
          code={`console.log("Start");\n\n// This is passed to the Web API. The JS thread moves on immediately.\nsetTimeout(() => {\n  console.log("Timeout done");\n}, 0);\n\nconsole.log("End");\n\n// Output:\n// 1. Start\n// 2. End\n// 3. Timeout done`}
          onTryIt={onTryIt}
        />
      </div>
    ),
  },
  'callstack': {
    title: 'The Call Stack',
    content: (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold mt-8 mb-4 text-neutral-900 dark:text-[#eaeaea]">What is the Call Stack?</h2>
        <p className="text-[15px] leading-[28px] text-neutral-600 dark:text-[#a1a1a1]">
          The Call Stack is a data structure (specifically, a LIFO stack - Last In, First Out) that the JavaScript engine uses to keep track of its place in a script that calls multiple functions. It records which function is currently running and which functions are invoked from within that function.
        </p>
        
        <img src={`${imgBase}callStack.png`} alt="Call Stack" className="w-full rounded-lg border border-neutral-200 dark:border-[#333333] shadow-md my-8" />
        <img src={`${imgBase}jsEngineAgain.png`} alt="JS Engine Call Stack" className="w-full rounded-lg border border-neutral-200 dark:border-[#333333] shadow-md my-8" />

        <h2 className="text-2xl font-bold mt-12 mb-4 text-neutral-900 dark:text-[#eaeaea]">Stack Overflow</h2>
        <p className="text-[15px] leading-[28px] text-neutral-600 dark:text-[#a1a1a1]">
          Since the stack is a fixed amount of memory allocated by the browser, if you push too many functions onto the stack without returning, you will get a <strong>Stack Overflow</strong> error. This usually happens with infinite recursion.
        </p>

        <CodeExample 
          title="Stack Operations"
          code={`function multiply(a, b) {\n  return a * b; // Step 3: Returns and pops off stack\n}\n\nfunction square(n) {\n  return multiply(n, n); // Step 2: Pushed to stack\n}\n\nfunction printSquare(n) {\n  const result = square(n); // Step 1: Pushed to stack\n  console.log(result);\n}\n\nprintSquare(4);`}
          onTryIt={onTryIt}
        />
      </div>
    ),
  },
  'type-coercion': {
    title: 'Type Coercion & Equality',
    content: (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold mt-8 mb-4 text-neutral-900 dark:text-[#eaeaea]">What is Type Coercion?</h2>
        <p className="text-[15px] leading-[28px] text-neutral-600 dark:text-[#a1a1a1]">
          Type coercion is the automatic or implicit conversion of values from one data type to another (such as strings to numbers). JavaScript is a weakly typed language, so it will often try to convert types for you when operations involve mismatched types.
        </p>

        <h3 className="text-xl font-semibold mt-12 mb-4 text-neutral-900 dark:text-[#eaeaea]">Strict vs Loose Equality (== vs ===)</h3>
        <ul className="list-disc pl-5 space-y-2 text-[15px] text-neutral-600 dark:text-[#a1a1a1] marker:text-neutral-400">
          <li><InlineCode>==</InlineCode> (Loose Equality): Compares values after attempting to coerce them to the same type.</li>
          <li><InlineCode>===</InlineCode> (Strict Equality): Compares values <strong>without</strong> coercing them. Both value and type must match.</li>
        </ul>

        <CodeExample 
          title="Coercion Gotchas"
          code={`console.log(1 == "1");    // true (string "1" is coerced to number 1)\nconsole.log(1 === "1");   // false (different types)\n\nconsole.log(0 == false);  // true\nconsole.log("" == false); // true\n\n// The "+" operator favors strings, while "-" favors numbers\nconsole.log("5" + 2); // "52"\nconsole.log("5" - 2); // 3`}
          onTryIt={onTryIt}
        />
        
        <InfoAlert>
          <strong>Best Practice:</strong> Always use strict equality (<InlineCode>===</InlineCode> and <InlineCode>!==</InlineCode>) to avoid unpredictable bugs caused by implicit coercion.
        </InfoAlert>
      </div>
    ),
  }
});
