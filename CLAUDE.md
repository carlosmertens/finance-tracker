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

This is a single-file React app (`src/App.jsx`) — all state and UI lives there. No routing, no external state management, no backend.

**State in `App`:**
- `transactions` — array of `{ id, description, amount, type, category, date }`. `amount` is stored as a string (known bug — arithmetic on it produces incorrect totals).
- `description`, `amount`, `type`, `category` — controlled form inputs for adding a new transaction.
- `filterType`, `filterCategory` — filter the displayed transaction list.

**Known issues (intentional for the course):**
- `amount` is stored as a string, so `reduce` sums produce wrong totals (string concatenation instead of numeric addition).
- The "Freelance Work" seed transaction is incorrectly typed as `"expense"` instead of `"income"`.
- No delete functionality.
- UI styling needs improvement.

Data is in-memory only — resets on page refresh.
