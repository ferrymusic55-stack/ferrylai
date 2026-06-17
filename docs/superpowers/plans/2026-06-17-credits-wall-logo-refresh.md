# Credits Wall Logo Refresh Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace Credits Wall placeholder art with unified real brand logos and remove Trigger Music.

**Architecture:** Keep the existing plaque layout, extend the plaque renderer to show a logo image, and swap the content data to point at real brand assets. Normalize the visual system in CSS instead of adding new component complexity.

**Tech Stack:** React, TypeScript, Vite, CSS, local static assets

---

### Task 1: Prepare Credits Wall asset model

**Files:**
- Modify: `src/content/caseMedia.ts`

- [ ] Add or reuse per-plaque image sources for each remaining Credits Wall brand.
- [ ] Remove the Trigger Music Shanghai entry from the Credits Wall dataset.
- [ ] Keep title and caption metadata intact for text fallback and readability.

### Task 2: Render logos inside plaque cards

**Files:**
- Modify: `src/ui/ChapterCaseMedia.tsx`
- Modify: `src/styles/global.css`

- [ ] Add a logo frame to plaque rendering above the existing title and caption.
- [ ] Style the logo frame so mixed aspect ratios still align cleanly.
- [ ] Apply monochrome treatment and restrained hover polish without changing plaque interaction behavior.

### Task 3: Add real logo assets

**Files:**
- Create/Modify: `public/assets/cases/credits-wall/*`

- [ ] Download public logo files for the remaining brands.
- [ ] Save them into the project under stable filenames.
- [ ] Prefer transparent assets that can be normalized in CSS.

### Task 4: Verify and ship

**Files:**
- Test: `tests/ui/AppShell.test.tsx`

- [ ] Update tests only if the rendered Credits Wall structure changes in a user-visible way.
- [ ] Run focused tests if needed.
- [ ] Run full test suite.
- [ ] Run production build and confirm `dist/` updates cleanly.
