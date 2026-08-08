# JS-Mastery Engine

A world-class JavaScript Learning & Visualization platform designed with the Vercel Geist Aesthetic (Pure Monochrome).

## Features

- **Interactive Curriculum**: Learn JavaScript through interactive lessons and challenges.
- **Code Sandbox**: A robust environment with Monaco Editor for writing and testing code.
- **Visualizer Engine**: Real-time visualization of the Call Stack, Memory Heap, and Execution Context.
- **Interview Prep**: Targeted exercises for technical interview readiness.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: Strict TypeScript
- **Styling**: Tailwind CSS v4 (Vercel Geist Aesthetic)
- **Icons**: `lucide-react`
- **Utilities**: `clsx`, `tailwind-merge`
- **Editor**: `@monaco-editor/react` (Lazy Loaded)
- **Animations**: `framer-motion`
- **Database & Auth**: Supabase (`@supabase/ssr`, `@supabase/supabase-js`)

## Getting Started

1. **Install Dependencies**:
```bash
npm install lucide-react clsx tailwind-merge @monaco-editor/react framer-motion @supabase/ssr @supabase/supabase-js
```

2. **Run the Development Server**:
```bash
npm run dev
```

3. **Open the Application**:
Navigate to [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```text
src/
├── app/
│   ├── (dashboard)/
│   │   ├── curriculum/
│   │   ├── sandbox/
│   │   └── interview/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── ui/
│   ├── editor/
│   ├── visualizer/
│   └── layout/
├── lib/
│   ├── supabase/
│   └── utils.ts
├── hooks/
├── types/
└── workers/
    └── engine.worker.ts
```
