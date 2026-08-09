import React from 'react';
import { ContentGeneratorArgs } from './types';

export const getInterviewContent = ({ CodeExample, InlineCode, InfoAlert, onTryIt, imgBase }: ContentGeneratorArgs) => ({
  'interview-scope': {
    title: 'Scope & TDZ Puzzles',
    content: (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold mt-8 mb-4 text-neutral-900 dark:text-[#eaeaea]">The Classic Interview Puzzle</h2>
        <p className="text-[15px] leading-[28px] text-neutral-600 dark:text-[#a1a1a1]">
          Interviewers love testing your knowledge of the <strong>Temporal Dead Zone (TDZ)</strong> and the differences between <InlineCode>var</InlineCode> and <InlineCode>let</InlineCode> within loops and asynchronous functions.
        </p>
        
        <CodeExample 
          title="The var loop trap"
          code={`for (var i = 0; i < 3; i++) {\n  setTimeout(() => console.log("var:", i), 100);\n}\n\nfor (let j = 0; j < 3; j++) {\n  setTimeout(() => console.log("let:", j), 100);\n}`}
          onTryIt={onTryIt}
        />

        <InfoAlert>
          <strong>Why this happens:</strong> <InlineCode>var</InlineCode> is function-scoped. There is only ONE <InlineCode>i</InlineCode> shared across all loop iterations. By the time the timeout runs, the loop has finished and <InlineCode>i</InlineCode> is 3. However, <InlineCode>let</InlineCode> is block-scoped, meaning a brand new <InlineCode>j</InlineCode> is created for EVERY iteration!
        </InfoAlert>

        <h3 className="text-xl font-semibold mt-12 mb-4 text-neutral-900 dark:text-[#eaeaea]">TDZ Trick Questions</h3>
        <p className="text-[15px] leading-[28px] text-neutral-600 dark:text-[#a1a1a1]">
          Another common question involves shadowing variables and hitting the Temporal Dead Zone.
        </p>

        <CodeExample 
          title="Shadowing & TDZ"
          code={`let x = 10;\nfunction puzzle() {\n  // What happens here?\n  console.log(x);\n  let x = 20;\n}\npuzzle();`}
          onTryIt={onTryIt}
        />
      </div>
    ),
  },
  'interview-closures': {
    title: 'Closures & Memory Leaks',
    content: (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold mt-8 mb-4 text-neutral-900 dark:text-[#eaeaea]">Testing Closure Knowledge</h2>
        <p className="text-[15px] leading-[28px] text-neutral-600 dark:text-[#a1a1a1]">
          To prove you deeply understand closures, interviewers often ask you to build a function that retains state across multiple calls without using global variables.
        </p>

        <CodeExample 
          title="Build a function that adds N"
          code={`function add(x) {\n  return function(y) {\n    return x + y;\n  };\n}\n\nconst add5 = add(5);\nconsole.log(add5(2)); // 7\nconsole.log(add5(10)); // 15\n\n// Or in one line:\nconsole.log(add(10)(20)); // 30`}
          onTryIt={onTryIt}
        />

        <h3 className="text-xl font-semibold mt-12 mb-4 text-neutral-900 dark:text-[#eaeaea]">Memory Leaks</h3>
        <p className="text-[15px] leading-[28px] text-neutral-600 dark:text-[#a1a1a1]">
          Because closures hold references to their outer Lexical Environment, they prevent the Garbage Collector from freeing that memory. If you store large objects in a closure and never release the inner function, you create a memory leak.
        </p>

        <CodeExample 
          title="Accidental Memory Leak"
          code={`function createLeak() {\n  const massiveData = new Array(1000000).fill("leak");\n  \n  return function() {\n    console.log("I am keeping massiveData alive in memory!");\n    // even if massiveData isn't used here, some JS engines\n    // keep the entire lexical environment alive.\n  }\n}\n\nconst leaker = createLeak();\n// Until 'leaker' is set to null, massiveData is trapped in memory.`}
          onTryIt={onTryIt}
        />
      </div>
    ),
  },
  'interview-async': {
    title: 'Event Loop & Async Traps',
    content: (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold mt-8 mb-4 text-neutral-900 dark:text-[#eaeaea]">Microtasks vs Macrotasks</h2>
        <p className="text-[15px] leading-[28px] text-neutral-600 dark:text-[#a1a1a1]">
          The absolute most common advanced interview question is asking for the exact output order of a mix of <InlineCode>console.log</InlineCode>, <InlineCode>Promises</InlineCode>, and <InlineCode>setTimeout</InlineCode>.
        </p>

        <CodeExample 
          title="The Ultimate Event Loop Puzzle"
          code={`console.log("1. Start");\n\nsetTimeout(() => {\n  console.log("2. Timeout (Macrotask)");\n}, 0);\n\nPromise.resolve().then(() => {\n  console.log("3. Promise (Microtask)");\n});\n\nconsole.log("4. End");\n\n// What is the exact order of output?`}
          onTryIt={onTryIt}
        />

        <InfoAlert>
          <strong>The Rule:</strong> The Event Loop processes the entire <strong>Microtask Queue</strong> (Promises) before it processes a single task from the <strong>Macrotask Queue</strong> (setTimeout). 
          Therefore the order is: 1, 4, 3, 2.
        </InfoAlert>
      </div>
    ),
  },
});
