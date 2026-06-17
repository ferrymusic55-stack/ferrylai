# Credits Wall Finale Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redesign the `Credits Wall` chapter into a premium final-room plaque wall with unified brand presentation, quieter supporting timeline, and stronger closing hierarchy.

**Architecture:** Keep the existing chapter system intact, but give the `credits-wall` media layer a dedicated plaque-mode rendering path driven by structured text data instead of inconsistent image logos. Update the chapter copy and CSS so the final chapter reads as a curated gallery installation while preserving current contact behavior and chapter transition logic.

**Tech Stack:** React, TypeScript, CSS, Vitest, Vite

---

## File Structure

- Modify: `/Users/ferryferrygood/Documents/Codex/2026-06-11/files-mentioned-by-the-user-ferry/ferry-music-journey/src/content/caseMedia.ts`
  - Replace the current mixed-image `credits-wall` proof strip with structured plaque entries.
- Modify: `/Users/ferryferrygood/Documents/Codex/2026-06-11/files-mentioned-by-the-user-ferry/ferry-music-journey/src/ui/ChapterCaseMedia.tsx`
  - Add a chapter-specific plaque rendering path while preserving existing image/video behavior.
- Modify: `/Users/ferryferrygood/Documents/Codex/2026-06-11/files-mentioned-by-the-user-ferry/ferry-music-journey/src/content/chapters.ts`
  - Strengthen `credits-wall` title/subtitle/body copy for finale positioning.
- Modify: `/Users/ferryferrygood/Documents/Codex/2026-06-11/files-mentioned-by-the-user-ferry/ferry-music-journey/src/styles/global.css`
  - Add premium plaque wall layout, typography, hover states, and quieter timeline treatment.
- Modify: `/Users/ferryferrygood/Documents/Codex/2026-06-11/files-mentioned-by-the-user-ferry/ferry-music-journey/tests/content/chapters.test.ts`
  - Assert final copy direction and plaque content constraints.
- Modify: `/Users/ferryferrygood/Documents/Codex/2026-06-11/files-mentioned-by-the-user-ferry/ferry-music-journey/tests/ui/AppShell.test.tsx`
  - Assert the new finale heading appears and contact still expands.

### Task 1: Define Credits Wall Plaque Data

**Files:**
- Modify: `/Users/ferryferrygood/Documents/Codex/2026-06-11/files-mentioned-by-the-user-ferry/ferry-music-journey/src/content/caseMedia.ts`
- Test: `/Users/ferryferrygood/Documents/Codex/2026-06-11/files-mentioned-by-the-user-ferry/ferry-music-journey/tests/content/chapters.test.ts`

- [ ] **Step 1: Write the failing content assertions**

```ts
it("uses a curated credits wall plaque set with verified names", () => {
  const creditsWallItems = chapterCaseMedia["credits-wall"]?.items ?? [];
  const titles = creditsWallItems.map((item) => item.title);

  expect(creditsWallItems).toHaveLength(10);
  expect(titles).toEqual([
    "Rolls-Royce",
    "Huawei",
    "DJI",
    "Carlsberg",
    "Mitsubishi Electric",
    "Garena",
    "Free Fire",
    "Universal Music",
    "Hong Kong Philharmonic",
    "Trigger Music Shanghai"
  ]);
});
```

- [ ] **Step 2: Run the focused test to verify it fails**

Run:

```bash
PATH=/Users/ferryferrygood/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin:$PATH \
/Users/ferryferrygood/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node \
.tooling/package/bin/npm-cli.js test -- --run tests/content/chapters.test.ts
```

Expected: FAIL because the credits wall currently has 4 mixed proof items and different titles.

- [ ] **Step 3: Replace the credits wall data with plaque entries**

```ts
"credits-wall": {
  layout: "proof-strip",
  items: [
    { type: "image", src: "", title: "Rolls-Royce", caption: "Luxury Launch" },
    { type: "image", src: "", title: "Huawei", caption: "Brand Sound Work" },
    { type: "image", src: "", title: "DJI", caption: "Brand Music Direction" },
    { type: "image", src: "", title: "Carlsberg", caption: "Commercial Campaign" },
    { type: "image", src: "", title: "Mitsubishi Electric", caption: "Brand Collaboration" },
    { type: "image", src: "", title: "Garena", caption: "Music Leadership" },
    { type: "image", src: "", title: "Free Fire", caption: "Global Game Music" },
    { type: "image", src: "", title: "Universal Music", caption: "Arrangement / Production" },
    { type: "image", src: "", title: "Hong Kong Philharmonic", caption: "Original Orchestral Work" },
    { type: "image", src: "", title: "Trigger Music Shanghai", caption: "Music Direction" }
  ]
}
```

Implementation note: the actual step should introduce a small optional flag or metadata shape that marks these as text plaques instead of real image assets, rather than relying on empty `src` values in final code.

- [ ] **Step 4: Run the focused test to verify it passes**

Run the same command from Step 2.

Expected: PASS for the new plaque list assertion.

- [ ] **Step 5: Commit**

```bash
git add src/content/caseMedia.ts tests/content/chapters.test.ts
git commit -m "feat: define curated credits wall plaque set"
```

### Task 2: Add Plaque Rendering Mode

**Files:**
- Modify: `/Users/ferryferrygood/Documents/Codex/2026-06-11/files-mentioned-by-the-user-ferry/ferry-music-journey/src/ui/ChapterCaseMedia.tsx`
- Test: `/Users/ferryferrygood/Documents/Codex/2026-06-11/files-mentioned-by-the-user-ferry/ferry-music-journey/tests/ui/AppShell.test.tsx`

- [ ] **Step 1: Write the failing UI assertion for plaque text**

```ts
it("renders the credits wall as curated text plaques", () => {
  window.history.replaceState(null, "", "/#credits-wall");

  render(<App />);

  expect(screen.getByText("Rolls-Royce")).toBeInTheDocument();
  expect(screen.getByText("Hong Kong Philharmonic")).toBeInTheDocument();
});
```

- [ ] **Step 2: Run the focused UI test to verify it fails**

Run:

```bash
PATH=/Users/ferryferrygood/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin:$PATH \
/Users/ferryferrygood/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node \
.tooling/package/bin/npm-cli.js test -- --run tests/ui/AppShell.test.tsx
```

Expected: FAIL because those text plaques are not rendered yet.

- [ ] **Step 3: Add a dedicated plaque branch in `ChapterCaseMedia`**

```tsx
const isCreditsWallPlaques = chapterId === "credits-wall";

if (isCreditsWallPlaques) {
  return (
    <div
      className={`chapter-case-media chapter-case-media--${chapterId} chapter-case-media--plaques`}
      key={chapterId}
      aria-label={`${chapterId} case media`}
    >
      {mediaSet.items.map((item, index) => (
        <button
          type="button"
          aria-label={`Focus ${item.title}`}
          className={`chapter-case-media__plaque ${
            activeIndex === index ? "chapter-case-media__plaque--active" : ""
          }`}
          key={`${item.title}-${index}`}
          style={{ "--case-delay": `${index * 70}ms` } as CSSProperties}
          onClick={() => setActiveIndex(index)}
        >
          <span className="chapter-case-media__plaque-title">{item.title}</span>
          <span className="chapter-case-media__plaque-caption">{item.caption}</span>
        </button>
      ))}
    </div>
  );
}
```

- [ ] **Step 4: Run the focused UI test to verify it passes**

Run the same command from Step 2.

Expected: PASS and existing credits wall contact test still green.

- [ ] **Step 5: Commit**

```bash
git add src/ui/ChapterCaseMedia.tsx tests/ui/AppShell.test.tsx
git commit -m "feat: render credits wall as plaque gallery"
```

### Task 3: Strengthen Credits Wall Copy

**Files:**
- Modify: `/Users/ferryferrygood/Documents/Codex/2026-06-11/files-mentioned-by-the-user-ferry/ferry-music-journey/src/content/chapters.ts`
- Test: `/Users/ferryferrygood/Documents/Codex/2026-06-11/files-mentioned-by-the-user-ferry/ferry-music-journey/tests/content/chapters.test.ts`

- [ ] **Step 1: Write the failing copy assertion**

```ts
it("uses stronger finale copy for the credits wall", () => {
  const creditsWall = chapters.find((chapter) => chapter.id === "credits-wall");

  expect(creditsWall?.title).toBe("Selected proof, long-term collaborators, and cultural platforms.");
  expect(creditsWall?.subtitle).toBe(
    "A closing wall of brands, institutions, platforms, and roles built across Ferry's music journey."
  );
});
```

- [ ] **Step 2: Run the focused content test to verify it fails**

Run the command from Task 1 Step 2.

Expected: FAIL because the current title/subtitle still use the older generic credits wording.

- [ ] **Step 3: Update the credits wall copy**

```ts
{
  id: "credits-wall",
  eyebrow: "Credits Wall",
  title: "Selected proof, long-term collaborators, and cultural platforms.",
  subtitle:
    "A closing wall of brands, institutions, platforms, and roles built across Ferry's music journey.",
  contentDepth: "proof-wall",
  sceneMood: "dark-gallery",
  body: [
    "2013 Baron School of Music / Recording Engineer",
    "2016 Hong Kong Philharmonic / Composer",
    "2019 Universal Music / Arranger",
    "2019-2022 Garena / Music Director",
    "2022-Present Trigger Music Shanghai / Music Director"
  ]
}
```

- [ ] **Step 4: Run the focused content test to verify it passes**

Run the command from Task 1 Step 2.

Expected: PASS for the updated copy assertions.

- [ ] **Step 5: Commit**

```bash
git add src/content/chapters.ts tests/content/chapters.test.ts
git commit -m "refactor: strengthen credits wall finale copy"
```

### Task 4: Style the Museum Grid Finale

**Files:**
- Modify: `/Users/ferryferrygood/Documents/Codex/2026-06-11/files-mentioned-by-the-user-ferry/ferry-music-journey/src/styles/global.css`
- Test: `/Users/ferryferrygood/Documents/Codex/2026-06-11/files-mentioned-by-the-user-ferry/ferry-music-journey/tests/ui/AppShell.test.tsx`

- [ ] **Step 1: Write the failing UI assertion for plaque styling hooks**

```ts
it("uses a dedicated credits wall plaque layout class", () => {
  window.history.replaceState(null, "", "/#credits-wall");

  render(<App />);

  expect(document.querySelector(".chapter-case-media--plaques")).toBeTruthy();
  expect(document.querySelector(".chapter-case-media__plaque")).toBeTruthy();
});
```

- [ ] **Step 2: Run the focused UI test to verify it fails**

Run the command from Task 2 Step 2.

Expected: FAIL until the final class names and layout land together.

- [ ] **Step 3: Add the plaque wall CSS and quieter finale composition**

```css
.chapter-case-media--plaques {
  left: clamp(360px, 38vw, 640px);
  right: clamp(28px, 5vw, 84px);
  top: clamp(112px, 14vh, 154px);
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
  z-index: 3;
}

.chapter-case-media__plaque {
  min-height: 112px;
  padding: 18px 16px;
  border: 1px solid rgba(244, 241, 235, 0.16);
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.01)),
    rgba(10, 10, 10, 0.78);
  backdrop-filter: blur(8px);
}

.chapter-case-media__plaque-title {
  display: block;
  font-family: Georgia, "Times New Roman", serif;
  font-size: clamp(18px, 1.7vw, 28px);
  line-height: 1.02;
}

.chapter-case-media__plaque-caption {
  display: block;
  margin-top: 10px;
  color: rgba(244, 241, 235, 0.48);
  font-size: 11px;
  text-transform: uppercase;
}

.chapter-backdrop[data-chapter="credits-wall"] .chapter-backdrop__copy {
  width: min(420px, calc(100vw - 56px));
}

.chapter-backdrop[data-chapter="credits-wall"] .chapter-backdrop__subtitle,
.chapter-backdrop[data-chapter="credits-wall"] .chapter-backdrop__copy h1 {
  max-width: 18ch;
}
```

- [ ] **Step 4: Run the focused UI test to verify it passes**

Run the command from Task 2 Step 2.

Expected: PASS and no regressions in contact expansion behavior.

- [ ] **Step 5: Commit**

```bash
git add src/styles/global.css tests/ui/AppShell.test.tsx
git commit -m "style: redesign credits wall as museum plaque finale"
```

### Task 5: Full Verification

**Files:**
- Verify: `/Users/ferryferrygood/Documents/Codex/2026-06-11/files-mentioned-by-the-user-ferry/ferry-music-journey/dist`

- [ ] **Step 1: Run the full test suite**

```bash
PATH=/Users/ferryferrygood/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin:$PATH \
/Users/ferryferrygood/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node \
.tooling/package/bin/npm-cli.js test -- --run
```

Expected: `4 passed` test files and `23 passed` tests or updated total if new assertions were added.

- [ ] **Step 2: Run the production build**

```bash
PATH=/Users/ferryferrygood/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin:$PATH \
/Users/ferryferrygood/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node \
.tooling/package/bin/npm-cli.js run build
```

Expected: Vite build completes successfully and updates `dist/`.

- [ ] **Step 3: Manually inspect the credits wall in the built app**

Open:

```text
/Users/ferryferrygood/Documents/Codex/2026-06-11/files-mentioned-by-the-user-ferry/ferry-music-journey/dist/index.html#credits-wall
```

Expected:

- plaque wall shows about 10 unified brand plaques
- no mismatched raw logos dominate the screen
- timeline feels quieter than the wall
- contact module still expands and does not collide badly

- [ ] **Step 4: Commit**

```bash
git add src/content/caseMedia.ts src/ui/ChapterCaseMedia.tsx src/content/chapters.ts src/styles/global.css tests/content/chapters.test.ts tests/ui/AppShell.test.tsx
git commit -m "feat: redesign credits wall finale"
```
