# Credits Wall Contact Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a premium contact section inside the Credits Wall chapter using Ferry's Xiaohongshu card and WeChat QR assets.

**Architecture:** Keep the existing menu contact minimal, and render a dedicated `CreditsWallContact` block only inside the `credits-wall` chapter. Store contact asset URLs in a small content module and style the contact block as the final conversion surface of the portfolio.

**Tech Stack:** React, TypeScript, Vite public assets, CSS, Vitest.

---
