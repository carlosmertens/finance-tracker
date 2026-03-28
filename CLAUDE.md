# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm install      # Install dependencies
npm run dev      # Start dev server at http://localhost:5173
npm run build    # Production build
npm run lint     # Run ESLint
npm run preview  # Preview production build
```

## Architecture

React app split into focused components. No routing, no external state management, no backend.

**Components:**
- `App.jsx` — root component, owns `transactions` state, passes data and callbacks down.
- `Summary.jsx` — computes and displays total income, expenses, and balance from `transactions` prop.****
- `TransactionForm.jsx` — owns its own form state (`description`, `amount`, `type`, `category`), calls `onAdd(transaction)` on submit.
- `TransactionList.jsx` — owns filter state (`filterType`, `filterCategory`), renders filtered transactions table.

**State in `App`:**
- `transactions` — array of `{ id, description, amount, type, category, date }`. `amount` is a number.

**Known issues (intentional for the course):**
- The "Freelance Work" seed transaction is incorrectly typed as `"expense"` instead of `"income"`.
- No delete functionality.
- UI styling needs improvement.

Data is in-memory only — resets on page refresh.

## Coding Preferences

**Modern JS/TS:** Use `map`, `filter`, `reduce`, `find`. No imperative loops (`for`/`while`) unless necessary.

**Immutability:** `const` by default; avoid mutations.

**Syntax:** Use arrow functions and destructuring.

**Tooling (Biome):** Follow all Biome lint/format defaults.

**Imports:** Must be sorted/grouped (Built-in > External > Internal).

**Naming:** camelCase (vars/fns), PascalCase (types/classes).

**Linting:** No `var`; use template literals; resolve all warnings proactively.
