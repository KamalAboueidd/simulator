import React from 'react';
import { ContentGeneratorArgs } from './types';

export const getExecutionContent = ({ CodeExample, InlineCode, InfoAlert, onTryIt, imgBase }: ContentGeneratorArgs) => ({
  'execution-context': {
    title: 'Execution Context',
    content: (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold mt-8 mb-4 text-neutral-900 dark:text-[#eaeaea]">What is the Execution Context?</h2>
        <p className="text-[15px] leading-[28px] text-neutral-600 dark:text-[#a1a1a1]">
          Everything in JavaScript happens inside an <strong>Execution Context</strong>. You can think of it as a localized environment in which JavaScript code is evaluated and executed. 
        </p>
        
        <ul className="list-disc pl-5 space-y-2 text-[15px] text-neutral-600 dark:text-[#a1a1a1] marker:text-neutral-400">
          <li><strong>Global Execution Context:</strong> Created by default when your script runs. It creates the global object (e.g., <InlineCode>window</InlineCode> in browsers) and the <InlineCode>this</InlineCode> binding.</li>
          <li><strong>Function Execution Context:</strong> Created every single time a function is invoked.</li>
        </ul>

        <img src={`${imgBase}EXExecutionPhases.png`} alt="Execution Phases" className="w-full rounded-lg border border-neutral-200 dark:border-[#333333] shadow-md my-8" />

        <h2 className="text-2xl font-bold mt-12 mb-4 text-neutral-900 dark:text-[#eaeaea]">The Two Phases of Execution</h2>
        <p className="text-[15px] leading-[28px] text-neutral-600 dark:text-[#a1a1a1]">
          When the engine creates an execution context, it happens in two distinct phases:
        </p>

        <ol className="list-decimal pl-5 space-y-4 text-[15px] text-neutral-600 dark:text-[#a1a1a1] marker:text-neutral-400">
          <li>
            <strong className="text-neutral-900 dark:text-[#eaeaea]">Memory Creation Phase:</strong> The engine scans the code and allocates memory space for variables and functions. Variables declared with <InlineCode>var</InlineCode> are initialized with <InlineCode>undefined</InlineCode>, while functions are stored in their entirety.
          </li>
          <li>
            <strong className="text-neutral-900 dark:text-[#eaeaea]">Code Execution Phase:</strong> Once memory is allocated, the engine runs through the code line by line, assigning actual values to the variables in memory and executing function calls.
          </li>
        </ol>

        <CodeExample 
          title="Context Creation Example"
          code={`console.log(n); // undefined (due to memory creation phase)\nvar n = 2; // code execution phase assigns value\n\nfunction square(num) {\n  return num * num;\n}\n\nconst result = square(n);`}
          onTryIt={onTryIt}
        />
      </div>
    ),
  },
  'lexical-env': {
    title: 'Lexical Environment & Scope Chain',
    content: (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold mt-8 mb-4 text-neutral-900 dark:text-[#eaeaea]">What is a Lexical Environment?</h2>
        <p className="text-[15px] leading-[28px] text-neutral-600 dark:text-[#a1a1a1]">
          A Lexical Environment is a data structure that holds an <strong>identifier-variable mapping</strong> (where identifiers are variable/function names, and variables are the actual objects or primitives). Every Execution Context has an associated Lexical Environment.
        </p>

        <img src={`${imgBase}lexical_env.png`} alt="Lexical Environment" className="w-full rounded-lg border border-neutral-200 dark:border-[#333333] shadow-md my-8" />

        <h2 className="text-2xl font-bold mt-12 mb-4 text-neutral-900 dark:text-[#eaeaea]">The Scope Chain</h2>
        <p className="text-[15px] leading-[28px] text-neutral-600 dark:text-[#a1a1a1]">
          Along with local variables, every Lexical Environment also contains a <strong>reference to its outer environment</strong>. When JavaScript tries to access a variable, if it cannot find it in the current environment, it follows this reference to the outer environment, and so on, until it reaches the Global Environment. This is called the <strong>Scope Chain</strong>.
        </p>

        <CodeExample 
          title="Scope Chain in Action"
          code={`const globalVar = "I am global";\n\nfunction outer() {\n  const outerVar = "I am outer";\n  \n  function inner() {\n    // Can access its own scope, outer scope, and global scope\n    console.log(globalVar, outerVar);\n  }\n  inner();\n}\n\nouter();`}
          onTryIt={onTryIt}
        />
      </div>
    ),
  },
  'hoisting': {
    title: 'Hoisting',
    content: (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold mt-8 mb-4 text-neutral-900 dark:text-[#eaeaea]">What is Hoisting?</h2>
        <p className="text-[15px] leading-[28px] text-neutral-600 dark:text-[#a1a1a1]">
          <strong>Hoisting</strong> is JavaScript's default behavior of moving declarations to the top of the current scope. However, it's important to understand that the code isn't actually physically moved. Instead, during the <strong>Memory Creation Phase</strong>, variable and function declarations are put into memory before any code executes.
        </p>
        
        <img src={`${imgBase}Hoisting.jpg`} alt="Hoisting" className="w-full rounded-lg border border-neutral-200 dark:border-[#333333] shadow-md my-8" />

        <h2 className="text-2xl font-bold mt-12 mb-4 text-neutral-900 dark:text-[#eaeaea]">var vs let/const (Temporal Dead Zone)</h2>
        <ul className="list-disc pl-5 space-y-2 text-[15px] text-neutral-600 dark:text-[#a1a1a1] marker:text-neutral-400">
          <li><strong>var</strong> declarations are hoisted and initialized with <InlineCode>undefined</InlineCode>.</li>
          <li><strong>let</strong> and <strong>const</strong> declarations are hoisted but <strong>NOT</strong> initialized. Attempting to access them before their declaration line results in a <InlineCode>ReferenceError</InlineCode>. The time between the start of the block and the actual declaration is known as the <strong>Temporal Dead Zone (TDZ)</strong>.</li>
        </ul>

        <CodeExample 
          title="The Temporal Dead Zone"
          code={`console.log(hoistedVar); // undefined\n// console.log(hoistedLet); // ReferenceError: Cannot access 'hoistedLet' before initialization\n\nvar hoistedVar = "I am var";\nlet hoistedLet = "I am let";`}
          onTryIt={onTryIt}
        />
      </div>
    ),
  },
  'function-invocation': {
    title: 'Function Invocation, Arguments, Rest',
    content: (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold mt-8 mb-4 text-neutral-900 dark:text-[#eaeaea]">Function Invocation</h2>
        <p className="text-[15px] leading-[28px] text-neutral-600 dark:text-[#a1a1a1]">
          When a function is invoked, a new Execution Context is created and pushed to the Call Stack. Along with the context, you gain access to parameters passed to the function.
        </p>

        <img src={`${imgBase}args_rest.png`} alt="Arguments & Rest" className="w-full rounded-lg border border-neutral-200 dark:border-[#333333] shadow-md my-8" />

        <h2 className="text-2xl font-bold mt-12 mb-4 text-neutral-900 dark:text-[#eaeaea]">The 'arguments' object vs Rest Parameters</h2>
        <p className="text-[15px] leading-[28px] text-neutral-600 dark:text-[#a1a1a1]">
          Historically, functions had an implicit <InlineCode>arguments</InlineCode> object, which is an array-like object containing all passed arguments. Modern JS introduces <strong>Rest Parameters</strong> (<InlineCode>...</InlineCode>), which gather remaining arguments into an actual Array.
        </p>

        <CodeExample 
          title="Rest Parameters"
          code={`// The modern way to handle unknown number of arguments\nfunction sumAll(first, ...rest) {\n  console.log("First arg:", first);\n  console.log("Rest is a true array:", Array.isArray(rest));\n  \n  return rest.reduce((sum, num) => sum + num, first);\n}\n\nconsole.log(sumAll(10, 20, 30, 40));`}
          onTryIt={onTryIt}
        />
        
        <InfoAlert>
          Arrow functions do <strong>not</strong> have their own <InlineCode>arguments</InlineCode> object. If you need dynamic arguments inside an arrow function, you must use Rest Parameters.
        </InfoAlert>
      </div>
    ),
  },
});
