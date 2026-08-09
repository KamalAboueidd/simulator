import React from 'react';
import { ContentGeneratorArgs } from './types';

export const getDataStructuresContent = ({ CodeExample, InlineCode, InfoAlert, onTryIt, imgBase }: ContentGeneratorArgs) => ({
  'set': {
    title: 'Set',
    content: (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold mt-8 mb-4 text-neutral-900 dark:text-[#eaeaea]">What is a Set?</h2>
        <p className="text-[15px] leading-[28px] text-neutral-600 dark:text-[#a1a1a1]">
          A <InlineCode>Set</InlineCode> is a special type collection – "set of values" (without keys), where each value may occur only <strong>once</strong>. If you try to add a duplicate value, the Set simply ignores it.
        </p>

        <h2 className="text-2xl font-bold mt-12 mb-4 text-neutral-900 dark:text-[#eaeaea]">Key Methods</h2>
        <ul className="list-disc pl-5 space-y-2 text-[15px] text-neutral-600 dark:text-[#a1a1a1] marker:text-neutral-400">
          <li><InlineCode>new Set([iterable])</InlineCode> – creates the set, optionally from an array of values.</li>
          <li><InlineCode>set.add(value)</InlineCode> – adds a value, returns the set itself.</li>
          <li><InlineCode>set.delete(value)</InlineCode> – removes the value.</li>
          <li><InlineCode>set.has(value)</InlineCode> – returns true if the value exists in the set.</li>
          <li><InlineCode>set.clear()</InlineCode> – removes everything from the set.</li>
          <li><InlineCode>set.size</InlineCode> – returns the elements count.</li>
        </ul>

        <CodeExample 
          title="Removing Array Duplicates using Set"
          code={`const numbers = [1, 2, 2, 3, 4, 4, 5];\n\n// A Set automatically removes duplicates\nconst uniqueSet = new Set(numbers);\n\n// Convert back to Array using the spread operator\nconst uniqueArray = [...uniqueSet];\n\nconsole.log(uniqueArray); // [1, 2, 3, 4, 5]`}
          onTryIt={onTryIt}
        />
      </div>
    ),
  },
  'weakset': {
    title: 'WeakSet',
    content: (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold mt-8 mb-4 text-neutral-900 dark:text-[#eaeaea]">What is a WeakSet?</h2>
        <p className="text-[15px] leading-[28px] text-neutral-600 dark:text-[#a1a1a1]">
          A <InlineCode>WeakSet</InlineCode> is a collection of garbage-collectable values, including objects and non-registered symbols. Unlike a regular Set, a WeakSet only accepts objects, and the references to these objects are "weak".
        </p>

        <h2 className="text-2xl font-bold mt-12 mb-4 text-neutral-900 dark:text-[#eaeaea]">Why use WeakSet?</h2>
        <p className="text-[15px] leading-[28px] text-neutral-600 dark:text-[#a1a1a1]">
          If an object is only referenced inside a WeakSet and nowhere else in the application, the Garbage Collector will automatically remove it from memory. This prevents <strong>memory leaks</strong> when tracking objects like DOM elements. Because of this, WeakSets are <strong>not iterable</strong> (no <InlineCode>forEach</InlineCode> or <InlineCode>size</InlineCode>), because the objects inside could be garbage collected at any time.
        </p>

        <CodeExample 
          title="WeakSet Usage"
          code={`let john = { name: "John" };\nlet visitedSet = new WeakSet();\n\nvisitedSet.add(john); // John visited us\n\nconsole.log(visitedSet.has(john)); // true\n\n// John leaves (all other references to john are removed)\njohn = null;\n\n// Now the object { name: "John" } will be removed from memory automatically!\n// visitedSet.has(john) would be false (if we could still reference it)`}
          onTryIt={onTryIt}
        />
      </div>
    ),
  },
  'map': {
    title: 'Map',
    content: (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold mt-8 mb-4 text-neutral-900 dark:text-[#eaeaea]">What is a Map?</h2>
        <p className="text-[15px] leading-[28px] text-neutral-600 dark:text-[#a1a1a1]">
          A <InlineCode>Map</InlineCode> is a collection of keyed data items, just like an <InlineCode>Object</InlineCode>. But the main difference is that Map allows keys of <strong>any type</strong> (even objects, functions, or NaN!).
        </p>

        <h2 className="text-2xl font-bold mt-12 mb-4 text-neutral-900 dark:text-[#eaeaea]">Map vs Object</h2>
        <ul className="list-disc pl-5 space-y-2 text-[15px] text-neutral-600 dark:text-[#a1a1a1] marker:text-neutral-400">
          <li><strong>Keys:</strong> Object keys must be strings or Symbols. Map keys can be anything.</li>
          <li><strong>Order:</strong> Map iterates its elements in insertion order. Object order is not strictly guaranteed.</li>
          <li><strong>Size:</strong> Map has a built-in <InlineCode>size</InlineCode> property. For objects, you must use <InlineCode>Object.keys(obj).length</InlineCode>.</li>
        </ul>

        <CodeExample 
          title="Using Objects as Keys"
          code={`const userMap = new Map();\nconst userObj = { name: "Alice" };\n\n// Setting the object itself as the key!\nuserMap.set(userObj, "Premium User");\n\nconsole.log(userMap.get(userObj)); // "Premium User"\nconsole.log(userMap.size); // 1`}
          onTryIt={onTryIt}
        />
      </div>
    ),
  },
  'weakmap': {
    title: 'WeakMap',
    content: (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold mt-8 mb-4 text-neutral-900 dark:text-[#eaeaea]">What is a WeakMap?</h2>
        <p className="text-[15px] leading-[28px] text-neutral-600 dark:text-[#a1a1a1]">
          Just like WeakSet is to Set, <InlineCode>WeakMap</InlineCode> is to Map. The keys in a WeakMap must be <strong>objects</strong> (or non-registered symbols), not primitive values.
        </p>

        <h2 className="text-2xl font-bold mt-12 mb-4 text-neutral-900 dark:text-[#eaeaea]">Private Data and Caching</h2>
        <p className="text-[15px] leading-[28px] text-neutral-600 dark:text-[#a1a1a1]">
          WeakMaps are incredible for attaching additional data to objects that belong to another system (like DOM elements) without interfering with garbage collection. When the DOM element is removed, the associated data in the WeakMap is automatically destroyed.
        </p>

        <CodeExample 
          title="Caching with WeakMap"
          code={`const cache = new WeakMap();\n\nfunction processObject(obj) {\n  if (!cache.has(obj)) {\n    // Simulate heavy calculation\n    const result = "Processed: " + obj.id;\n    cache.set(obj, result);\n  }\n  return cache.get(obj);\n}\n\nlet item = { id: 1 };\nconsole.log(processObject(item));\n\n// If item is set to null, the cache entry is garbage collected.\nitem = null;`}
          onTryIt={onTryIt}
        />
      </div>
    ),
  },
  'modules': {
    title: 'Modules (ESM vs CJS)',
    content: (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold mt-8 mb-4 text-neutral-900 dark:text-[#eaeaea]">The Need for Modules</h2>
        <p className="text-[15px] leading-[28px] text-neutral-600 dark:text-[#a1a1a1]">
          As JavaScript applications grew, keeping all code in one massive file became impossible. Modules allow you to split your code into separate, reusable files.
        </p>

        <h2 className="text-2xl font-bold mt-12 mb-4 text-neutral-900 dark:text-[#eaeaea]">CommonJS (Node.js Legacy)</h2>
        <p className="text-[15px] leading-[28px] text-neutral-600 dark:text-[#a1a1a1]">
          Historically, Node.js created the <strong>CommonJS</strong> module system. It uses <InlineCode>require()</InlineCode> to import and <InlineCode>module.exports</InlineCode> to export. It loads modules <strong>synchronously</strong> and dynamically at runtime.
        </p>

        <h2 className="text-2xl font-bold mt-12 mb-4 text-neutral-900 dark:text-[#eaeaea]">ES Modules (The Modern Standard)</h2>
        <p className="text-[15px] leading-[28px] text-neutral-600 dark:text-[#a1a1a1]">
          <strong>ES Modules (ESM)</strong> is the official standard in JavaScript. It uses <InlineCode>import</InlineCode> and <InlineCode>export</InlineCode>. ESM is statically analyzed, meaning the engine determines the dependencies <em>before</em> running the code. This enables powerful bundler optimizations like <strong>Tree Shaking</strong> (removing unused exports from the final bundle).
        </p>

        <CodeExample 
          title="ESM Syntax"
          code={`// math.js\nexport const add = (a, b) => a + b;\nexport default function multiply(a, b) { return a * b; }\n\n// main.js\n// import multiply, { add } from './math.js';\n// console.log(add(2, 3));`}
          onTryIt={onTryIt}
        />
      </div>
    ),
  },
});
