
# React + TypeScript Cheatsheet (Interview-Ready)

A minimal **Vite + React + TypeScript** project preloaded with **copy‑pasteable templates** that you can use during live coding challenges.

## 📦 What's inside
- ✅ Basic component patterns (props, state, events)
- ✅ `useEffect` + fetch template
- ✅ List & conditional rendering
- ✅ Custom hooks
- ✅ Context API (typed)
- ✅ Reusable form
- ✅ Handy TypeScript utility types
- ✅ Simple utilities with types & tests (TDD-ready with Vitest)

## 🚀 Quick start
```bash
# 1) Install deps
npm install

# 2) Start dev server
npm run dev

# 3) Build
npm run build
```

> If you don't have Node set up on the interview machine, you can still open the repo and copy/paste the templates directly from `src/`.

## 📚 Folder structure
```
src/
  components/   # Reusable components
  hooks/        # Custom hooks
  context/      # Context API (typed)
  utils/        # Utilities & types
```

## 🧩 Snippets index
- `components/HelloWorld.tsx` – basic FC
- `components/Counter.tsx` – props/state
- `components/ClickHandler.tsx` – typed events
- `components/FetchUsers.tsx` – useEffect + fetch
- `components/TodoList.tsx` – lists & keys
- `components/Loader.tsx` – conditional rendering
- `components/SimpleForm.tsx` – controlled form
- `hooks/useWindowWidth.ts` – custom hook
- `context/ThemeContext.tsx` – typed context/provider
- `utils/types.ts` – common utility types

## 📝 Interview tips
- Prefer **explicit prop types** over `React.FC` when you need `children` optionality.
- Keep **async effects** wrapped in inner functions.
- Memoize heavy lists with `React.memo`/`useMemo` only when necessary.
- Derive state from props sparingly; prefer **single source of truth**.
- For fetch challenges, stub network with a simple `Promise.resolve` mock if needed.

Good luck 🍀 — and feel free to fork/extend!
