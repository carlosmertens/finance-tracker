---
name: Project Overview
description: Core tech stack, tooling, and structural facts about the finance-tracker app
type: project
---

React 19 + Vite app. No routing, no backend, no external state management.
Dependencies: react, react-dom, recharts.
Linter: ESLint (eslint + eslint-plugin-react-hooks + eslint-plugin-react-refresh). CLAUDE.md says "Biome" but package.json has no Biome — only ESLint is actually installed.
Fonts loaded via Google Fonts in index.html: Playfair Display, Syne, JetBrains Mono.
CSS split across index.css (variables, resets, scrollbar) and App.css (all component styles).

**Why:** Knowing the real toolchain (ESLint, not Biome) matters for lint rule enforcement in reviews.
**How to apply:** When flagging Biome compliance issues, note that the project only has ESLint configured. Don't assume Biome rules apply unless Biome is added.
