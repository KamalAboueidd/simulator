# JS-Mastery Engine

**JS-Mastery Engine** is a cutting-edge JavaScript Learning and Visualization platform. It offers an interactive, real-time, step-by-step visualizer that lets you see exactly how JavaScript executes under the hood. Designed with the elegant Vercel Geist Aesthetic (Pure Monochrome), it makes learning advanced JavaScript concepts intuitive and visually stunning.

---

## 🌟 System Overview & Features

### 1. 🧠 Custom JavaScript Runtime Engine
At the core of JS-Mastery Engine is a custom-built JavaScript evaluator. It doesn't just use `eval()`; it parses your code into an **Abstract Syntax Tree (AST)** using Babel and interprets it step-by-step.
- **Language Support:** Variables (`var`, `let`, `const`), Functions, Closures, Loops, If/Else, and Arithmetic operations.
- **Advanced Types:** Supports Objects, Arrays, and deep Assignment Expressions.
- **Non-Blocking Architecture:** Isolated execution inside a **Web Worker** guarantees that the main UI never freezes, safely catching infinite loops and heavy computations.

### 2. 📚 Call Stack Visualizer
Watch functions get pushed and popped in real-time to understand the synchronous nature of JavaScript.
- Tracks **Global Execution Context** and individual Function Execution Contexts.
- Displays function names, line numbers, and scope records inside every stack frame.
- Automatically and gracefully handles Stack Overflow errors.

### 3. 🔄 Event Loop & Task Queues Architecture
Understand asynchronous JavaScript like a senior engineer. The platform accurately models the JavaScript concurrency model.
- **Web APIs:** Visualizes timers (`setTimeout`) and tracks their pending state in the background.
- **Macrotask Queue:** See callbacks dynamically move from Web APIs into the Macrotask Queue when timers expire.
- **Microtask Queue:** Full support for `Promise.resolve().then()`. Visually demonstrates how microtasks bypass macrotasks in the queue priority.
- **Dynamic Event Loop Graphic:** A real-time animated node representing the Event Loop actively polling and picking up tasks.

### 4. 📦 Memory Heap Visualizer
Demystify reference types and memory allocation (pass-by-reference vs pass-by-value).
- Allocates unique simulated memory addresses (e.g. `0x1F2A33`) for complex objects and arrays.
- Prevents memory duplication: variables pointing to the same object share the same Heap Reference natively.
- Deeply tracks mutations so you can watch object properties update in real-time across references.

### 5. ⚙️ Step-by-Step Debugger & Time Travel
- **Continuous Execution:** Execute code automatically with an animated playback showing the current line executing.
- **Granular Stepping (Step / Prev Step):** Manually step forward and backward through the code execution AST node by AST node. The Engine supports full deterministic time-travel debugging.
- **Monaco Integration:** The built-in Monaco Editor highlights the exact line currently being executed by the engine, synchronized perfectly with the visual state.
- **Console Output:** A fully integrated simulated terminal that logs outputs and errors exactly as they occur in virtual time.

---

## 🛠️ Architecture Under the Hood

The architecture utilizes a strict separation of concerns, divided into a **Frontend React UI** and an **Isolated Engine Worker**.

1. **AST Parsing:** When execution is triggered, the raw string from the Monaco Editor is sent to the Web Worker. The worker uses `@babel/parser` to convert the string code into a robust Abstract Syntax Tree.
2. **Deterministic Evaluation:** A custom Generator-based `ASTEvaluator` recursively evaluates the tree, explicitly yielding execution at every significant operational node (Variable Declaration, Function Call, Loop Iteration, etc).
3. **State Snapshots:** At every yield point, the engine generates an immutable snapshot of the entire runtime state (Call Stack, Memory Heap, Task Queues, and Virtual Time).
4. **PostMessage Transport:** These snapshots are serialized and sent back to the main thread UI using the Structured Clone Algorithm.
5. **Reconciliation & Hydration:** The `useJSEngine` hook stores these snapshots in a linear history array. This guarantees that the React UI renders the exact state of the virtual machine and allows seamless bi-directional time-travel debugging.

---

## 💻 Tech Stack

- **Framework:** [Next.js 15](https://nextjs.org/) (App Router)
- **Language:** Strict TypeScript
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) (Vercel Geist Aesthetic - pure black & white, sleek borders)
- **Code Editor:** `@monaco-editor/react`
- **Animations:** `framer-motion`
- **Icons:** `lucide-react`
- **AST Parsing:** `@babel/types`, `@babel/parser`

---

## 🚀 Getting Started

1. **Clone & Install Dependencies**:
   ```bash
   npm install
   ```

2. **Run the Development Server**:
   ```bash
   npm run dev
   ```

3. **Open the Application**:
   Navigate to [http://localhost:3000](http://localhost:3000) in your browser. Click on the "Simulator" tab to start visualizing your code!

---

*Built for JavaScript learners and visual thinkers to master the underlying mechanics of the language.*
