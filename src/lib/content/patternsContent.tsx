import React from 'react';
import { ContentGeneratorArgs } from './types';

export const getPatternsContent = ({ CodeExample, InlineCode, InfoAlert, onTryIt, imgBase }: ContentGeneratorArgs) => ({
  'prototypes': {
    title: 'Prototypes & Inheritance',
    content: (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold mt-8 mb-4 text-neutral-900 dark:text-[#eaeaea]">What is a Prototype?</h2>
        <p className="text-[15px] leading-[28px] text-neutral-600 dark:text-[#a1a1a1]">
          Unlike traditional Class-based languages (like Java or C++), JavaScript uses <strong>Prototypal Inheritance</strong>. Every object in JavaScript has a built-in property, which is called its prototype. The prototype is itself an object, so the prototype will have its own prototype, making what's called a <strong>Prototype Chain</strong>.
        </p>

        <img src={`${imgBase}prototypes.png`} alt="Prototypes" className="w-full rounded-lg border border-neutral-200 dark:border-[#333333] shadow-md my-8" />
        <img src={`${imgBase}Js-Prototypes.webp`} alt="JS Prototypes" className="w-full rounded-lg border border-neutral-200 dark:border-[#333333] shadow-md my-8" />

        <h2 className="text-2xl font-bold mt-12 mb-4 text-neutral-900 dark:text-[#eaeaea]">The Prototype Chain</h2>
        <p className="text-[15px] leading-[28px] text-neutral-600 dark:text-[#a1a1a1]">
          When you try to access a property of an object, if the property can't be found in the object itself, the engine looks for the property in the object's prototype. If it still can't be found, it looks in the prototype's prototype, and so on until it reaches an object with a <InlineCode>null</InlineCode> prototype (which is <InlineCode>Object.prototype</InlineCode>).
        </p>

        <CodeExample 
          title="Prototype Chain Example"
          code={`const animal = {\n  eats: true\n};\n\nconst rabbit = {\n  jumps: true\n};\n\n// Set animal as the prototype of rabbit\nObject.setPrototypeOf(rabbit, animal);\n\nconsole.log(rabbit.jumps); // true (from rabbit)\nconsole.log(rabbit.eats);  // true (inherited from animal)`}
          onTryIt={onTryIt}
        />
      </div>
    ),
  },
  'proxy-reflect': {
    title: 'Proxy & Reflect API',
    content: (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold mt-8 mb-4 text-neutral-900 dark:text-[#eaeaea]">Meta-Programming with Proxy</h2>
        <p className="text-[15px] leading-[28px] text-neutral-600 dark:text-[#a1a1a1]">
          The <strong>Proxy</strong> object enables you to create a proxy for another object, which can intercept and redefine fundamental operations for that object (like reading a property, writing, enumeration, or function invocation). This is used heavily in modern frameworks like Vue 3 for reactivity.
        </p>

        <h2 className="text-2xl font-bold mt-12 mb-4 text-neutral-900 dark:text-[#eaeaea]">Traps & Handlers</h2>
        <p className="text-[15px] leading-[28px] text-neutral-600 dark:text-[#a1a1a1]">
          When you create a Proxy, you define a <strong>handler</strong> object that contains <strong>traps</strong> (methods that intercept operations).
        </p>

        <CodeExample 
          title="Intercepting Object Access"
          code={`const target = { name: "Alice", secret: "123" };\n\nconst handler = {\n  get(target, prop) {\n    if (prop === 'secret') return "ACCESS DENIED";\n    return target[prop];\n  }\n};\n\nconst proxy = new Proxy(target, handler);\nconsole.log(proxy.name);   // "Alice"\nconsole.log(proxy.secret); // "ACCESS DENIED"`}
          onTryIt={onTryIt}
        />
      </div>
    ),
  },
  'generators': {
    title: 'Generators & Iterators',
    content: (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold mt-8 mb-4 text-neutral-900 dark:text-[#eaeaea]">What are Generators?</h2>
        <p className="text-[15px] leading-[28px] text-neutral-600 dark:text-[#a1a1a1]">
          Normal functions execute from start to finish. <strong>Generators</strong> are special functions that can be paused and resumed, allowing them to yield multiple values over time. They are declared with the <InlineCode>function*</InlineCode> syntax.
        </p>

        <h2 className="text-2xl font-bold mt-12 mb-4 text-neutral-900 dark:text-[#eaeaea]">The Yield Keyword</h2>
        <p className="text-[15px] leading-[28px] text-neutral-600 dark:text-[#a1a1a1]">
          When a generator encounters the <InlineCode>yield</InlineCode> keyword, it pauses execution and returns the yielded value. Calling the generator's <InlineCode>next()</InlineCode> method resumes execution until the next yield.
        </p>

        <CodeExample 
          title="Infinite Number Generator"
          code={`function* idMaker() {\n  let index = 0;\n  while (true) {\n    yield index++;\n  }\n}\n\nconst gen = idMaker();\nconsole.log(gen.next().value); // 0\nconsole.log(gen.next().value); // 1\nconsole.log(gen.next().value); // 2\n// We can call this forever!`}
          onTryIt={onTryIt}
        />
      </div>
    ),
  },
  'currying': {
    title: 'Currying & Partial Application',
    content: (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold mt-8 mb-4 text-neutral-900 dark:text-[#eaeaea]">What is Currying?</h2>
        <p className="text-[15px] leading-[28px] text-neutral-600 dark:text-[#a1a1a1]">
          Currying is an advanced functional programming technique. It transforms a function that takes multiple arguments into a sequence of functions that each take a single argument. E.g., <InlineCode>f(a, b, c)</InlineCode> becomes <InlineCode>f(a)(b)(c)</InlineCode>.
        </p>

        <h2 className="text-2xl font-bold mt-12 mb-4 text-neutral-900 dark:text-[#eaeaea]">Why is it useful?</h2>
        <p className="text-[15px] leading-[28px] text-neutral-600 dark:text-[#a1a1a1]">
          It helps in creating easily configurable functions (Partial Application) and prevents you from passing the same variables multiple times.
        </p>

        <CodeExample 
          title="Currying a logging function"
          code={`const logger = (level) => (message) => \`[\${level.toUpperCase()}] \${message}\`;\n\n// Partially applied functions\nconst logError = logger('error');\nconst logInfo = logger('info');\n\nconsole.log(logInfo("Server started"));\nconsole.log(logError("Out of memory"));`}
          onTryIt={onTryIt}
        />
      </div>
    ),
  },
  'event-propagation': {
    title: 'Event Propagation (Bubbling)',
    content: (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold mt-8 mb-4 text-neutral-900 dark:text-[#eaeaea]">The Event Lifecycle</h2>
        <p className="text-[15px] leading-[28px] text-neutral-600 dark:text-[#a1a1a1]">
          In the DOM, events do not only happen on the target element. They travel through the DOM tree in three phases:
        </p>
        <ol className="list-decimal pl-5 space-y-2 text-[15px] text-neutral-600 dark:text-[#a1a1a1] marker:text-neutral-400">
          <li><strong>Capturing Phase:</strong> Event goes down from the <InlineCode>window</InlineCode> to the target.</li>
          <li><strong>Target Phase:</strong> Event reaches the target element.</li>
          <li><strong>Bubbling Phase:</strong> Event bubbles up from the target back to the <InlineCode>window</InlineCode>.</li>
        </ol>

        <h2 className="text-2xl font-bold mt-12 mb-4 text-neutral-900 dark:text-[#eaeaea]">Event Delegation</h2>
        <p className="text-[15px] leading-[28px] text-neutral-600 dark:text-[#a1a1a1]">
          Instead of attaching event listeners to every single child (which consumes a lot of memory), we attach a single listener to the parent element and use the bubbling phase to catch events from the children.
        </p>

        <CodeExample 
          title="Event Delegation Logic"
          code={`// Instead of: \n// document.querySelectorAll('li').forEach(li => li.addEventListener('click', ...))\n\n// We do:\n// document.querySelector('ul').addEventListener('click', (e) => {\n//   if (e.target.tagName === 'LI') {\n//     console.log('List item clicked!');\n//   }\n// });\n\nconsole.log("Delegation saves memory!");`}
          onTryIt={onTryIt}
        />
      </div>
    ),
  },
  'debouncing': {
    title: 'Debounce & Throttle',
    content: (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold mt-8 mb-4 text-neutral-900 dark:text-[#eaeaea]">Handling Rapid Events</h2>
        <p className="text-[15px] leading-[28px] text-neutral-600 dark:text-[#a1a1a1]">
          When attaching listeners to events like scrolling or typing, the event can fire hundreds of times per second. Running complex code on every fire will crash the browser. We solve this using <strong>Debounce</strong> or <strong>Throttle</strong>.
        </p>

        <ul className="list-disc pl-5 space-y-2 text-[15px] text-neutral-600 dark:text-[#a1a1a1] marker:text-neutral-400">
          <li><strong>Debounce:</strong> Delays execution until a specified time has passed <em>since the last event</em> (e.g., waiting for the user to stop typing before searching).</li>
          <li><strong>Throttle:</strong> Ensures a function runs <em>at most once</em> within a specified time frame (e.g., checking scroll position every 200ms).</li>
        </ul>

        <CodeExample 
          title="Debounce Implementation"
          code={`function debounce(func, delay) {\n  let timeoutId;\n  return function(...args) {\n    clearTimeout(timeoutId);\n    timeoutId = setTimeout(() => {\n      func.apply(this, args);\n    }, delay);\n  };\n}\n\n// Try simulating rapid calls\nconst search = debounce(() => console.log("Searching API..."), 1000);\nsearch();\nsearch();\nsearch(); // Only the last call executes after 1 second!`}
          onTryIt={onTryIt}
        />
      </div>
    ),
  },
  'this-keyword': {
    title: 'The "this" Keyword',
    content: (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold mt-8 mb-4 text-neutral-900 dark:text-[#eaeaea]">What is "this"?</h2>
        <p className="text-[15px] leading-[28px] text-neutral-600 dark:text-[#a1a1a1]">
          In JavaScript, the <InlineCode>this</InlineCode> keyword refers to an object. Which object depends on <em>how</em> <InlineCode>this</InlineCode> is being invoked (used or called).
        </p>

        <ul className="list-disc pl-5 space-y-2 text-[15px] text-neutral-600 dark:text-[#a1a1a1] marker:text-neutral-400">
          <li>In an object method, <InlineCode>this</InlineCode> refers to the <strong>object</strong>.</li>
          <li>Alone, or in a regular function, <InlineCode>this</InlineCode> refers to the <strong>global object</strong> (<InlineCode>window</InlineCode>).</li>
          <li>In strict mode, <InlineCode>this</InlineCode> in a function is <InlineCode>undefined</InlineCode>.</li>
          <li>In an event, <InlineCode>this</InlineCode> refers to the <strong>element</strong> that received the event.</li>
        </ul>

        <h3 className="text-xl font-semibold mt-12 mb-4 text-neutral-900 dark:text-[#eaeaea]">Arrow Functions</h3>
        <p className="text-[15px] leading-[28px] text-neutral-600 dark:text-[#a1a1a1]">
          Arrow functions do <strong>not</strong> have their own <InlineCode>this</InlineCode>. They inherit it from the parent scope (Lexical Scoping). This makes them perfect for callbacks inside methods.
        </p>

        <CodeExample 
          title="Binding this"
          code={`const person = {\n  name: "Kamal",\n  greet: function() {\n    console.log("Normal:", this.name);\n    \n    // Arrow function inherits 'this' from greet()\n    const arrow = () => console.log("Arrow:", this.name);\n    arrow();\n  }\n};\n\nperson.greet();`}
          onTryIt={onTryIt}
        />
        
        <InfoAlert>
          You can explicitly bind <InlineCode>this</InlineCode> using <InlineCode>call()</InlineCode>, <InlineCode>apply()</InlineCode>, or <InlineCode>bind()</InlineCode>.
        </InfoAlert>
      </div>
    ),
  },
  'getters-setters': {
    title: 'Getters & Setters',
    content: (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold mt-8 mb-4 text-neutral-900 dark:text-[#eaeaea]">Controlling Property Access</h2>
        <p className="text-[15px] leading-[28px] text-neutral-600 dark:text-[#a1a1a1]">
          JavaScript allows you to define <strong>getters</strong> and <strong>setters</strong> on objects. They act like regular properties but are actually functions under the hood. This gives you exact control over how properties are read and written.
        </p>

        <CodeExample 
          title="Using get and set"
          code={`const user = {\n  firstName: "John",\n  lastName: "Doe",\n  \n  get fullName() {\n    return \`\${this.firstName} \${this.lastName}\`;\n  },\n  \n  set fullName(value) {\n    const parts = value.split(" ");\n    this.firstName = parts[0];\n    this.lastName = parts[1];\n  }\n};\n\nconsole.log(user.fullName); // "John Doe"\nuser.fullName = "Alice Smith";\nconsole.log(user.firstName); // "Alice"`}
          onTryIt={onTryIt}
        />
      </div>
    ),
  }
});
