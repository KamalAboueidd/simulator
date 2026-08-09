import React from 'react';
import { ContentGeneratorArgs } from './types';

export const getAsyncContent = ({ CodeExample, InlineCode, InfoAlert, onTryIt, imgBase }: ContentGeneratorArgs) => ({
  'callbacks': {
    title: 'Callbacks & Callback Hell',
    content: (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold mt-8 mb-4 text-neutral-900 dark:text-[#eaeaea]">What is a Callback?</h2>
        <p className="text-[15px] leading-[28px] text-neutral-600 dark:text-[#a1a1a1]">
          A callback is a function passed as an argument to another function. This technique allows a function to call another function. A callback function can run after another function has finished (asynchronous), or immediately (synchronous).
        </p>

        <h3 className="text-xl font-semibold mt-12 mb-4 text-neutral-900 dark:text-[#eaeaea]">Synchronous Callbacks</h3>
        <p className="text-[15px] leading-[28px] text-neutral-600 dark:text-[#a1a1a1]">
          Methods like <InlineCode>Array.prototype.map</InlineCode> or <InlineCode>Array.prototype.filter</InlineCode> take a callback function and execute it synchronously (immediately on every item).
        </p>
        <img src={`${imgBase}syncCallbacks.png`} alt="Sync Callbacks" className="w-full rounded-lg border border-neutral-200 dark:border-[#333333] shadow-md my-8" />

        <h3 className="text-xl font-semibold mt-12 mb-4 text-neutral-900 dark:text-[#eaeaea]">Asynchronous Callbacks & Callback Hell</h3>
        <p className="text-[15px] leading-[28px] text-neutral-600 dark:text-[#a1a1a1]">
          When waiting for a network request or file read, we pass a callback to run when the task is done. However, if you need to perform multiple async operations in sequence, you end up nesting callbacks inside callbacks. This creates a deeply nested, unreadable code structure known as <strong>Callback Hell</strong> or the <strong>Pyramid of Doom</strong>.
        </p>
        <img src={`${imgBase}Asyncallbacks.png`} alt="Async Callbacks" className="w-full rounded-lg border border-neutral-200 dark:border-[#333333] shadow-md my-8" />

        <CodeExample 
          title="Callback Hell Example"
          code={`// Simulating nested callbacks\nsetTimeout(() => {\n  console.log("Step 1 Complete");\n  setTimeout(() => {\n    console.log("Step 2 Complete");\n    setTimeout(() => {\n      console.log("Step 3 Complete (Callback Hell!)");\n    }, 1000);\n  }, 1000);\n}, 1000);`}
          onTryIt={onTryIt}
        />
      </div>
    ),
  },
  'promises': {
    title: 'Promises & Async/Await',
    content: (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold mt-8 mb-4 text-neutral-900 dark:text-[#eaeaea]">What is a Promise?</h2>
        <p className="text-[15px] leading-[28px] text-neutral-600 dark:text-[#a1a1a1]">
          A <strong>Promise</strong> is an object that links "Producing Code" (code that takes time) and "Consuming Code" (code that must wait). It represents the eventual completion (or failure) of an asynchronous operation and its resulting value, solving the problem of Callback Hell.
        </p>

        <p className="text-[15px] leading-[28px] text-neutral-600 dark:text-[#a1a1a1]">
          A Promise is in one of these states:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-[15px] text-neutral-600 dark:text-[#a1a1a1] marker:text-neutral-400">
          <li><strong>Pending:</strong> initial state, neither fulfilled nor rejected.</li>
          <li><strong>Fulfilled:</strong> meaning that the operation was completed successfully.</li>
          <li><strong>Rejected:</strong> meaning that the operation failed.</li>
        </ul>

        <h2 className="text-2xl font-bold mt-12 mb-4 text-neutral-900 dark:text-[#eaeaea]">The Microtask Queue</h2>
        <p className="text-[15px] leading-[28px] text-neutral-600 dark:text-[#a1a1a1]">
          When a Promise resolves, its <InlineCode>.then()</InlineCode> callback is <strong>not</strong> sent to the regular Callback Queue (Macrotask Queue). Instead, it goes to the <strong>Microtask Queue</strong>. The Event Loop prioritizes the Microtask Queue over the Macrotask Queue, executing all microtasks before checking the macrotask queue.
        </p>

        <CodeExample 
          title="Microtasks vs Macrotasks"
          code={`console.log("Start");\n\nsetTimeout(() => {\n  console.log("Macrotask (setTimeout)");\n}, 0);\n\nPromise.resolve().then(() => {\n  console.log("Microtask (Promise)");\n});\n\nconsole.log("End");\n\n// Try predicting the order before running!`}
          onTryIt={onTryIt}
        />

        <h2 className="text-2xl font-bold mt-12 mb-4 text-neutral-900 dark:text-[#eaeaea]">Async / Await</h2>
        <p className="text-[15px] leading-[28px] text-neutral-600 dark:text-[#a1a1a1]">
          <InlineCode>async</InlineCode> and <InlineCode>await</InlineCode> make promises easier to write. The keyword <InlineCode>async</InlineCode> before a function makes the function return a promise, and <InlineCode>await</InlineCode> makes the function pause the execution and wait for a resolved promise before it continues.
        </p>

        <CodeExample 
          title="Async/Await syntax"
          code={`async function fetchUser() {\n  try {\n    console.log("Fetching...");\n    // Simulating a delay\n    await new Promise(resolve => setTimeout(resolve, 1000));\n    console.log("Fetched!");\n    return { user: "John" };\n  } catch (err) {\n    console.log(err);\n  }\n}\n\nfetchUser();`}
          onTryIt={onTryIt}
        />
      </div>
    ),
  },
  'web-workers': {
    title: 'Web Workers (Multi-Threading)',
    content: (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold mt-8 mb-4 text-neutral-900 dark:text-[#eaeaea]">Breaking the Single-Thread Limit</h2>
        <p className="text-[15px] leading-[28px] text-neutral-600 dark:text-[#a1a1a1]">
          JavaScript is strictly single-threaded, meaning long-running computations will freeze the UI. <strong>Web Workers</strong> allow you to run JavaScript in background threads, enabling true parallel execution without blocking the user interface.
        </p>

        <InfoAlert>
          Web Workers do <strong>not</strong> have access to the <InlineCode>window</InlineCode> object, the <InlineCode>document</InlineCode> object, or the DOM. They are strictly for background computation and network requests.
        </InfoAlert>

        <h2 className="text-2xl font-bold mt-12 mb-4 text-neutral-900 dark:text-[#eaeaea]">Message Passing</h2>
        <p className="text-[15px] leading-[28px] text-neutral-600 dark:text-[#a1a1a1]">
          The main thread and the worker thread communicate by sending messages to each other using the <InlineCode>postMessage()</InlineCode> method. They listen for messages using the <InlineCode>onmessage</InlineCode> event handler.
        </p>

        <CodeExample 
          title="Simulated Web Worker Communication"
          code={`// Since we can't spawn actual files here, this is the concept:\n\n/* \n// IN main.js:\nconst worker = new Worker('worker.js');\nworker.postMessage({ type: 'CALCULATE', data: 1000000 });\nworker.onmessage = (e) => console.log('Result:', e.data);\n\n// IN worker.js:\nself.onmessage = function(e) {\n  let sum = 0;\n  for(let i=0; i<e.data.data; i++) sum += i;\n  self.postMessage(sum);\n}\n*/\n\nconsole.log("Workers enable parallel processing!");`}
          onTryIt={onTryIt}
        />
      </div>
    ),
  },
});
