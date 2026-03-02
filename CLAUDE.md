# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

**HookHub** is a Next.js 16 web application located in the `hookhub/` subdirectory. It uses the App Router, React 19, TypeScript, and Tailwind CSS v4.

## Commands

All commands should be run from the `hookhub/` directory.

```bash
npm run dev      # Start development server at http://localhost:3000
npm run build    # Production build
npm start        # Start production server (requires build first)
npm run lint     # Run ESLint
```

No test framework is configured.

## Architecture

- **`app/`** — Next.js App Router. All routes, layouts, and pages live here.
  - `layout.tsx` — Root layout: loads Geist fonts, sets metadata, wraps all pages.
  - `page.tsx` — Home page (`/`).
  - `globals.css` — Global styles; Tailwind CSS is imported here.
- **`public/`** — Static assets served at root URL.
- **`next.config.ts`** — Next.js configuration (currently minimal).
- **`tsconfig.json`** — TypeScript with strict mode; path alias `@/*` maps to the project root.

## Key Conventions

- Use the `@/` path alias for imports (e.g., `@/app/components/Foo`).
- Styling is done with Tailwind CSS v4 utility classes only — no separate CSS modules except `globals.css`.
- ESLint is configured with `next/core-web-vitals` and `next/typescript` rule sets.
