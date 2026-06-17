# Lightbox Viewer and Contact Mail Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a premium media lightbox for clickable chapter images/videos and include `info@trimusic.cn` in the `Contact Ferry` concierge branch.

**Architecture:** Extend chapter media click handling so it can open a global overlay viewer with image or video content, title, and caption. Update the `CONTACT` concierge branch to expose email alongside the existing Xiaohongshu and WeChat cards.

**Tech Stack:** React, TypeScript, CSS, Vitest, Vite

---

## File Structure

- Modify: `/Users/ferryferrygood/Documents/Codex/2026-06-11/files-mentioned-by-the-user-ferry/ferry-music-journey/src/content/concierge.ts`
- Modify: `/Users/ferryferrygood/Documents/Codex/2026-06-11/files-mentioned-by-the-user-ferry/ferry-music-journey/src/content/caseMedia.ts`
- Modify: `/Users/ferryferrygood/Documents/Codex/2026-06-11/files-mentioned-by-the-user-ferry/ferry-music-journey/src/ui/ChapterCaseMedia.tsx`
- Modify: `/Users/ferryferrygood/Documents/Codex/2026-06-11/files-mentioned-by-the-user-ferry/ferry-music-journey/src/ui/FerryConcierge.tsx`
- Modify: `/Users/ferryferrygood/Documents/Codex/2026-06-11/files-mentioned-by-the-user-ferry/ferry-music-journey/src/ui/ProjectDetailOverlay.tsx`
- Modify: `/Users/ferryferrygood/Documents/Codex/2026-06-11/files-mentioned-by-the-user-ferry/ferry-music-journey/src/app/AppShell.tsx`
- Modify: `/Users/ferryferrygood/Documents/Codex/2026-06-11/files-mentioned-by-the-user-ferry/ferry-music-journey/src/styles/global.css`
- Modify: `/Users/ferryferrygood/Documents/Codex/2026-06-11/files-mentioned-by-the-user-ferry/ferry-music-journey/tests/ui/AppShell.test.tsx`
