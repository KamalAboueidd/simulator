<div align="center">

<img src="./public/logo-js.png" alt="Simulation JavaScript Logo" width="90" />

### **Simulation JavaScript — See how JavaScript actually runs.**

An interactive JavaScript Event Loop simulator that visualizes the **Call Stack**, **Web APIs**, **Microtask & Macrotask Queues**, **Memory Heap**, and **Execution Timeline** step by step.

[![Live Platform](https://img.shields.io/badge/Live_Platform-simulator--js.vercel.app-F7DF1E?style=flat-square&logo=vercel&logoColor=000000)](https://simulator-js.vercel.app/)
[![Built With](https://img.shields.io/badge/Built_With-Next.js_%2B_React-000000?style=flat-square&logo=nextdotjs&logoColor=FFFFFF)](#tech-stack)
[![Testing](https://img.shields.io/badge/Testing-Jest-F7DF1E?style=flat-square&logo=jest&logoColor=000000)](#running-tests)
[![Access](https://img.shields.io/badge/Access-Zero_Sign--Up-262626?style=flat-square)](https://simulator-js.vercel.app/)

</div>

---

## Quick Preview

> Drop your recorded demo video at `./assets/demo.mp4` and GitHub will render it directly here.

<div align="center">
  <video src="./assets/demo.mp4" controls width="100%"></video>
</div>

---

## Why This Project Exists

> Many developers use JavaScript every day, but it is hard to see what happens **inside the engine** when code runs.

For example, why does a `Promise` callback run before `setTimeout(..., 0)`? Where do variables and objects live in memory? **Simulation JavaScript** solves this by turning invisible engine steps into a clear, interactive visual flow.

---

## What It Helps You Do

- **Call Stack**: See which execution context is currently active and what is waiting.
- **Web APIs**: Watch timers like `setTimeout` count down before entering a queue.
- **Microtask & Macrotask Queues**: Compare how `Promise` callbacks and timer callbacks are scheduled side by side.
- **Event Loop Diagram**: Follow the live path between the Call Stack, Queues, and Web APIs.
- **Memory Heap & Environments**: Inspect allocated objects and lexical scopes.
- **Execution Timeline**: Jump backward or forward to any step in your code.

---

## Tech Stack

- **Framework**: Next.js 16 (App Router) + React 19 + TypeScript
- **Styling**: Tailwind CSS
- **Code Editor**: Monaco Editor
- **AST & Engine**: Babel Parser + Custom JavaScript Runtime & Evaluator
- **Testing**: Jest + ts-jest

---

## Live Demo

Open https://simulator-js.vercel.app/ in your browser.

---

## Getting Started

Run the development server locally:

```bash
npm install
npm run dev
```

---

## Running Tests

The engine includes unit tests powered by **Jest**:

```bash
npm test
```
