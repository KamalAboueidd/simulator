# Simulation JavaScript

> An interactive JavaScript Event Loop simulator that shows how your code runs step by step.

---

## Why This Project Exists

Many developers use JavaScript every day, but it is hard to see what happens **inside the engine** when code runs. For example, why does a `Promise` run before `setTimeout(..., 0)`? Where do variables live in memory?

**Simulation JavaScript** solves this problem by turning invisible engine steps into a clear visual flow.

---

## What It Helps You Do

> Write any JavaScript code and watch it execute one step at a time.

- **Call Stack**: See which function is currently running and what is waiting.
- **Web APIs**: Watch timers like `setTimeout` count down before entering a queue.
- **Microtask & Macrotask Queues**: Compare how `Promise` callbacks and timer callbacks are scheduled side by side.
- **Event Loop Diagram**: Follow the live path between the Call Stack, Queues, and Web APIs.
- **Memory Heap & Environments**: Inspect allocated objects and lexical scopes.
- **Execution Timeline**: Jump backward or forward to any step in your code.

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
