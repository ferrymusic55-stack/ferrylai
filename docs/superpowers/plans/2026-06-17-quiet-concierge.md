# Quiet Concierge Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the chapter number HUD with a visual progress bar and add a global scripted `FERRY AI` concierge for collaboration-oriented questions and contact routing.

**Architecture:** Keep the existing shell architecture, but upgrade `MinimalHud` to render a progress track instead of numeric chapter counts. Add a new global AI concierge component mounted from `AppShell`, driven by local structured content and small interaction state. Use GSAP for subtle panel entrance and answer reveal motion while keeping reduced-motion fallbacks.

**Tech Stack:** React, TypeScript, CSS, GSAP, Vitest, Vite

---

## File Structure

- Create: `/Users/ferryferrygood/Documents/Codex/2026-06-11/files-mentioned-by-the-user-ferry/ferry-music-journey/src/content/concierge.ts`
- Create: `/Users/ferryferrygood/Documents/Codex/2026-06-11/files-mentioned-by-the-user-ferry/ferry-music-journey/src/ui/FerryConcierge.tsx`
- Modify: `/Users/ferryferrygood/Documents/Codex/2026-06-11/files-mentioned-by-the-user-ferry/ferry-music-journey/src/app/AppShell.tsx`
- Modify: `/Users/ferryferrygood/Documents/Codex/2026-06-11/files-mentioned-by-the-user-ferry/ferry-music-journey/src/ui/MinimalHud.tsx`
- Modify: `/Users/ferryferrygood/Documents/Codex/2026-06-11/files-mentioned-by-the-user-ferry/ferry-music-journey/src/styles/hud.css`
- Modify: `/Users/ferryferrygood/Documents/Codex/2026-06-11/files-mentioned-by-the-user-ferry/ferry-music-journey/src/styles/global.css`
- Modify: `/Users/ferryferrygood/Documents/Codex/2026-06-11/files-mentioned-by-the-user-ferry/ferry-music-journey/tests/ui/AppShell.test.tsx`

