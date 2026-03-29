---
name: Known Bugs
description: Documented and discovered bugs in the finance-tracker codebase
type: project
---

## Documented in CLAUDE.md (intentional for course)
- "Freelance Work" seed transaction (id: 4, App.jsx line 13) typed as `"expense"` instead of `"income"` — causes wrong Summary totals and wrong chart categorization.
- Delete functionality: now implemented as of the fc268a2 commit. CLAUDE.md known issues list is stale on this point.
- UI styling: addressed in recent overhaul.

## Discovered during 2026-03-28 review
- **TransactionForm `amount` type bug (Critical)**: `amount` state is a string (from `<input type="number">`). It is passed directly to `onAdd` without `parseFloat`/`Number()` conversion. Arithmetic in Summary (`sum + t.amount`) will do string concatenation instead of addition for newly added transactions — seed data has numeric amounts but form-added ones are strings.
- **`handleAdd` stale closure (Major)**: Uses spread `[...transactions, transaction]` instead of functional updater `setTransactions(prev => [...prev, transaction])`. Risk of stale state if rapid adds occur.
- **`handleDelete` stale closure (Major)**: Same pattern — `transactions.filter(...)` instead of functional updater.
- **`currentPeriod` recomputed every render (Minor)**: `new Date()` call in App render body; should be outside component or memoized.
- **`fmt` helper recreated every render in Summary (Minor)**: Defined inside component with no memoization.
- **`window.confirm` in TransactionList (Major)**: Blocks the main thread, not idiomatic React, inaccessible.
- **Negative balance rendered without sign in Summary (Major)**: `fmt` uses `n.toLocaleString` but if balance is negative, the `$` prefix is prepended before the minus sign producing `$-1234` instead of `-$1,234`.
- **`categories` array duplicated (Minor)**: Defined identically in both TransactionForm.jsx and TransactionList.jsx — should live in a shared constants file.
- **CSS `align-self: flex-start` on `.chart h2` has no effect (Minor)**: Parent `.chart` is not a flex container, so this property does nothing.
- **Global CSS selectors for `form`, `table`, `th`, `td`, `thead` (Major)**: These are element-level selectors in App.css that will affect any future form or table added to the app, not just the finance tracker's own components.
- **SVG chevron in CSS duplicated (Minor)**: The inline SVG data URI for the select dropdown arrow is copy-pasted verbatim in two places in App.css (`.filters select` and `form select`).

**Why:** Tracking these prevents re-discovering the same issues in follow-up reviews.
**How to apply:** Cross-reference this list when reviewing any of the affected files to confirm whether issues have been fixed.
