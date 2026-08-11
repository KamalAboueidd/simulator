# JS-Mastery Engine

**JS-Mastery Engine** is a cutting-edge JavaScript Learning and Visualization platform. It offers an interactive, real-time, step-by-step visualizer that lets you see exactly how JavaScript executes under the hood. Designed with the elegant Vercel Geist Aesthetic (Pure Monochrome), it makes learning advanced JavaScript concepts intuitive and visually stunning.

---

##  System Features

### 1. 🧠 Custom JavaScript Runtime Engine
At the core of JS-Mastery Engine is a custom-built JavaScript evaluator. It doesn't just use `eval()`; it parses your code into an **Abstract Syntax Tree (AST)** using Babel and interprets it step-by-step.
- Supports Variables (`var`, `let`, `const`), Functions, Closures, Loops, If/Else, and Arithmetic operations.
- Supports Objects and Assignment Expressions.
- Isolated execution inside a **Web Worker** to guarantee the main UI never freezes, even on infinite loops!

### 2.  The Call Stack Visualizer
Watch functions get pushed and popped in real-time. 
- Tracks **Global Execution Context** and individual Function Execution Contexts.
- Shows line numbers, function names, and scope records inside every stack frame.
- Automatically handles Stack Overflow errors gracefully.

### 3.  Event Loop & Task Queues
Understand asynchronous JavaScript like a senior engineer.
- **Web APIs**: Visualizes timers (`setTimeout`) and tracks their pending state.
- **Macrotask Queue**: See callbacks move from Web APIs into the Macrotask Queue when timers expire.
- **Microtask Queue**: Full support for `Promise.resolve().then()`. See microtasks bypass macrotasks in the queue priority.
- **Event Loop Graphic**: A dynamic, animated visual representation of the Event Loop picking up tasks.

### 4.  Memory Heap Visualizer
Visualize pass-by-reference vs pass-by-value.
- Allocates unique memory addresses (e.g. `0x1F2A33`) for complex objects and arrays.
- Prevents memory duplication: variables pointing to the same object share the same Heap Reference!
- Deeply tracks mutations so you can watch object properties update in real-time.

### 5.  Step-by-Step Debugger & Time Travel
- **Run**: Execute code continuously with an animated playback showing the current line executing.
- **Step / Prev Step**: Manually step forward and backward through the code execution AST node by AST node!
- **Code Highlighting**: The built-in Monaco Editor highlights the exact line currently being executed by the engine.

---

## 🛠️ How It Works Under the Hood

The architecture is divided into a **Frontend UI** and an **Isolated Engine Worker**.

1. **AST Parsing**: When you hit "Run", the raw code from the Monaco Editor is sent to the Web Worker. The worker uses `@babel/parser` to convert the string code into a syntax tree.
2. **Evaluation**: A custom Generator-based `ASTEvaluator` yields execution at every significant node (Variable Declaration, Function Call, etc).
3. **State Snapshots**: At every yield, the engine takes a snapshot of the Call Stack, Memory Heap, Task Queues, and Virtual Time.
4. **PostMessage Transport**: The snapshot is sent back to the React UI using the Structured Clone Algorithm.
5. **Reconciliation**: The `useJSEngine` hook stores these snapshots in a history array, allowing the UI to render the state perfectly and time-travel backwards/forwards seamlessly.

---

## 💻 Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Language**: Strict TypeScript
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) (Vercel Geist Aesthetic - pure black & white, sleek borders)
- **Code Editor**: `@monaco-editor/react`
- **Animations**: `framer-motion`
- **Icons**: `lucide-react`
- **AST Parsing**: `@babel/types`, `@babel/parser`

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

*Built with  for JavaScript learners and visual thinkers.*
