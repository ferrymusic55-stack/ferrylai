# Credits Wall Ribbon Design

## Goal

Turn the Credits Wall into an animated logo ribbon installation using the provided `UI/Credtwall_Logo` assets, showing only logos with a premium scroll-like motion.

## Direction

Use a dark exhibition wall with 2-3 horizontal logo ribbons. Each ribbon should move at a slightly different speed and opacity so the wall feels curated rather than repetitive. Logos stay monochrome or near-monochrome and are treated as the only visible content on the wall.

## Scope

- Replace the current plaque wall presentation on `credits-wall`.
- Use the provided logo assets from `UI/Credtwall_Logo`.
- Remove text captions and plaque-style brand labels from the wall.
- Keep the wall minimal, motion-led, and premium.

## UI Behavior

- The logo ribbons drift horizontally in a loop.
- Hover or focus slightly increases scale and contrast on the active logo.
- Motion remains subtle enough that the credits wall still feels elegant, not noisy.

## Files Likely Affected

- `src/content/caseMedia.ts`
- `src/ui/ChapterCaseMedia.tsx`
- `src/styles/global.css`

## Verification

- Credits Wall shows only logos, no plaque labels.
- The ribbons loop smoothly.
- The wall looks balanced across desktop viewport sizes.
