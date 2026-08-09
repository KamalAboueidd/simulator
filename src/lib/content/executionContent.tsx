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
  'variables': {
    title: 'Variables & Scope (let, const, var)',
    content: (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold mt-8 mb-4 text-neutral-900 dark:text-[#eaeaea]">Variable Declarations</h2>
        <p className="text-[15px] leading-[28px] text-neutral-600 dark:text-[#a1a1a1]">
          Before ES6, JavaScript only had function scope and global scope, managed by the <InlineCode>var</InlineCode> keyword. ES6 introduced <InlineCode>let</InlineCode> and <InlineCode>const</InlineCode> which provide <strong>Block Scope</strong>, leading to cleaner and more predictable code.
        </p>

        <h3 className="text-xl font-semibold mt-12 mb-4 text-neutral-900 dark:text-[#eaeaea]">1. var (Function Scope)</h3>
        <p className="text-[15px] leading-[28px] text-neutral-600 dark:text-[#a1a1a1]">
          Variables declared with <InlineCode>var</InlineCode> are scoped to the function they are declared in. If they are declared outside a function, they are globally scoped and attach themselves to the global <InlineCode>window</InlineCode> object. They can also be re-declared without error.
        </p>

        <h3 className="text-xl font-semibold mt-12 mb-4 text-neutral-900 dark:text-[#eaeaea]">2. let & const (Block Scope)</h3>
        <p className="text-[15px] leading-[28px] text-neutral-600 dark:text-[#a1a1a1]">
          <InlineCode>let</InlineCode> and <InlineCode>const</InlineCode> are scoped to the nearest enclosing block (e.g., inside an <InlineCode>if</InlineCode> statement or a <InlineCode>for</InlineCode> loop). They cannot be re-declared in the same scope. The only difference is that <InlineCode>const</InlineCode> cannot be reassigned (but if it holds an object, its properties can still be mutated).
        </p>

        <CodeExample 
          title="Block Scope vs Function Scope"
          code={`function testScope() {\n  if (true) {\n    var functionScoped = "I leak out!";\n    let blockScoped = "I am trapped!";\n  }\n  console.log(functionScoped); // "I leak out!"\n  // console.log(blockScoped); // ReferenceError\n}\n\ntestScope();`}
          onTryIt={onTryIt}
        />
      </div>
    ),
  },
  'closures': {
    title: 'Closures',
    content: (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold mt-8 mb-4 text-neutral-900 dark:text-[#eaeaea]">What is a Closure?</h2>
        <p className="text-[15px] leading-[28px] text-neutral-600 dark:text-[#a1a1a1]">
          A <strong>closure</strong> is a feature where an inner function has access to the outer (enclosing) function's variables—a scope chain. The closure has three scope chains: it has access to its own scope, it has access to the outer function's variables, and it has access to the global variables.
        </p>

        <h2 className="text-2xl font-bold mt-12 mb-4 text-neutral-900 dark:text-[#eaeaea]">The Magic of Lexical Scoping</h2>
        <p className="text-[15px] leading-[28px] text-neutral-600 dark:text-[#a1a1a1]">
          Even after the outer function has returned and its Execution Context has been popped off the Call Stack, the inner function still maintains a reference to the outer function's Lexical Environment! This is what allows patterns like Data Privacy.
        </p>

        <CodeExample 
          title="Data Privacy with Closures"
          code={`function createCounter() {\n  let count = 0; // Private variable\n  \n  return {\n    increment: function() {\n      count++;\n      return count;\n    },\n    decrement: function() {\n      count--;\n      return count;\n    }\n  };\n}\n\nconst counter = createCounter();\nconsole.log(counter.increment()); // 1\nconsole.log(counter.increment()); // 2\nconsole.log(counter.count);       // undefined (cannot access directly!)`}
          onTryIt={onTryIt}
        />
        
        <InfoAlert>
          Closures can cause memory leaks if not handled properly, because the garbage collector cannot clean up the outer function's variables as long as the inner function is still referencing them.
        </InfoAlert>
      </div>
    ),
  }
});
