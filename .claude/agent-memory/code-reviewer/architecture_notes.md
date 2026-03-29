---
name: Architecture Notes
description: Component responsibilities, state ownership, and architectural patterns in the finance-tracker
type: project
---

## State ownership
- `App.jsx` owns `transactions` array. Passes it down to Summary, SpendingChart, TransactionList.
- `TransactionForm` owns all its own form state (description, amount, type, category). Calls `onAdd(transaction)` on submit.
- `TransactionList` owns filter state (filterType, filterCategory). Receives transactions + onDelete from App.
- No context, no external state management — all prop drilling by design.

## Data shape
`transaction: { id, description, amount, type, category, date }`
- `amount` should be a number, but TransactionForm passes it as a string (bug).
- `type` is `"income"` | `"expense"`.
- `date` is ISO string `"YYYY-MM-DD"`.
- `id` uses `Date.now()` for new transactions — not collision-safe under rapid submission.

## Component rendering order in App
Header > Summary > SpendingChart > TransactionForm > TransactionList

## CSS architecture
- `index.css`: CSS custom properties (design tokens), global reset, scrollbar styles.
- `App.css`: All component-specific styles. Uses global element selectors (form, table, th, td) — risky for future growth.
- Fonts: Google Fonts CDN, loaded in index.html with preconnect hints.
- Animation: single `fadeUp` keyframe with staggered `animation-delay` per section.
