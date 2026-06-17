# Chapter Case Media Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add Ferry's categorized case images and videos into each chapter as premium, animated case media without destabilizing the background loop videos.

**Architecture:** Keep background playback in `ChapterBackdrop.tsx` unchanged except for inserting a separate `ChapterCaseMedia` overlay. Store case media metadata in `src/content/caseMedia.ts`, copy source assets into `public/assets/cases`, and style the overlay in `src/styles/global.css` so each chapter gets a tailored composition.

**Tech Stack:** React, TypeScript, Vite public assets, CSS animations, existing Vitest suite.

---

### Task 1: Copy Case Assets

**Files:**
- Create/copy files under `public/assets/cases/**`

- [x] **Step 1: Create destination folders**

```bash
mkdir -p public/assets/cases/{origin,luxury-ritual,game-worlds,music-production,ai-music-systems,orchestral-stage,ip-growth-engine,credits-wall}
```

- [x] **Step 2: Copy categorized source files**

Copy selected files from `/Users/ferryferrygood/Desktop/website/Personal_Ferry/**` into matching chapter folders with web-safe names.

### Task 2: Add Case Media Metadata

**Files:**
- Create: `src/content/caseMedia.ts`
- Modify: `src/scene/sceneTypes.ts`

- [x] **Step 1: Define media item types**

```ts
export interface ChapterCaseMediaItem {
  type: "image" | "video";
  src: string;
  title: string;
  caption: string;
}
```

- [x] **Step 2: Map each chapter to selected media**

Use `import.meta.env.BASE_URL` so static `file://` builds can load assets through relative URLs.

### Task 3: Build Case Media Overlay

**Files:**
- Create: `src/ui/ChapterCaseMedia.tsx`
- Modify: `src/ui/ChapterBackdrop.tsx`

- [x] **Step 1: Render chapter-specific media**

Render nothing if a chapter has no media. Render images and muted videos in a chapter-specific layout class.

- [x] **Step 2: Insert overlay above background and below copy**

Place `<ChapterCaseMedia chapterId={chapter.id} />` after the media layers and before the veil/copy.

### Task 4: Style Effects

**Files:**
- Modify: `src/styles/global.css`

- [x] **Step 1: Add premium floating media styles**

Use restrained frames, soft borders, slow drift, hover focus, and per-chapter placement.

- [x] **Step 2: Keep mobile readable**

Hide or reduce secondary case cards on small screens so copy stays legible.

### Task 5: Verify

**Files:**
- Test existing app behavior with current suite.

- [x] **Step 1: Build**

Run `npm run build`. Expected: TypeScript and Vite build exit 0.

- [x] **Step 2: Test**

Run `npm test -- --run`. Expected: 4 files and 15 tests pass.
