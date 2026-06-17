# Credits Wall Ribbon Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the Credits Wall plaque grid with animated logo ribbons using the provided local logo assets.

**Architecture:** Keep the chapter system intact, but special-case the credits wall renderer so it can build three looping ribbons from a curated logo list. Let CSS do the motion and spacing work, and keep the data layer focused on logo source mapping.

**Tech Stack:** React, TypeScript, Vite, CSS, static assets

---

### Task 1: Map local logo assets into the credits wall data

**Files:**
- Modify: `src/content/caseMedia.ts`

- [ ] Replace plaque items with logo-only entries that point at the files in `UI/Credtwall_Logo`.
- [ ] Remove the old caption/title dependence for the credits wall presentation.
- [ ] Keep a compact, readable brand name fallback in the data only if needed for accessibility.

### Task 2: Rebuild the credits wall renderer as ribbons

**Files:**
- Modify: `src/ui/ChapterCaseMedia.tsx`
- Modify: `src/styles/global.css`

- [ ] Replace plaque grid rendering with a ribbon layout for `credits-wall`.
- [ ] Group logos into 2-3 animated strips with slightly different speeds.
- [ ] Add hover/focus scaling and monochrome logo treatment.

### Task 3: Tune the wall to feel premium

**Files:**
- Modify: `src/styles/global.css`

- [ ] Refine spacing, opacity, blur, and movement so the ribbons feel curated.
- [ ] Remove plaque-specific shadows, borders, and text styles from the credits wall branch.
- [ ] Keep the rest of the site untouched.

### Task 4: Verify in tests and build

**Files:**
- Test: `tests/ui/AppShell.test.tsx`

- [ ] Update tests only if the credits wall selector or accessibility labels change.
- [ ] Run the focused UI test.
- [ ] Run the full test suite.
- [ ] Run the production build.
