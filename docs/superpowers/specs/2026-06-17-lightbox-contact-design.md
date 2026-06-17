# Lightbox Viewer and Contact Mail Design

## Goal

Improve the portfolio interaction in two focused ways:

1. Add `info@trimusic.cn` to the `Contact Ferry` branch inside the global `CONTACT` concierge.
2. Let visitors click chapter images or videos to open a premium full-screen viewer where media can be inspected properly.

## Viewer Direction

Use a dark **lightbox-style overlay** rather than inline expansion or file opening.

This keeps the site feeling like a curated exhibition:

- chapter stays in place underneath
- selected media opens above it
- image content can be viewed larger
- video content becomes actively watchable in the overlay

## Interaction

- Clicking any case image opens the overlay with that image.
- Clicking any case video opens the overlay with that video.
- Overlay includes:
  - close button
  - media title
  - media caption
- Video should not autoplay silently inside the overlay and then disappear into the page background. It should be clearly playable and inspectable.

## Contact Update

Inside the `Contact Ferry` scripted branch:

- keep the Xiaohongshu and WeChat visuals
- add `info@trimusic.cn`
- email should appear as a direct contact route, not hidden in a paragraph

## Visual Style

- black or charcoal full-screen overlay
- soft fade-in
- restrained border or frame around content
- no browser-tab feeling
- no heavy UI chrome

## Scope

This update should reuse the existing `ProjectDetailOverlay` pattern if practical, but it may evolve into a media viewer overlay if that gives a cleaner result than keeping the current placeholder fragment-only implementation.
