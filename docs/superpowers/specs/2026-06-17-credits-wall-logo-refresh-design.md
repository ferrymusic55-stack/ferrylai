# Credits Wall Logo Refresh Design

## Goal

Replace the placeholder Credits Wall plaques with real brand logos for every entry except Trigger Music, which will be removed.

## Direction

Use a unified logo-wall treatment:

- source public logos from the web
- convert their presentation to monochrome light-on-dark
- normalize scale and spacing so the wall feels premium and consistent
- keep each plaque's small caption line for context

## Scope

- Remove the Trigger Music Shanghai plaque.
- Update the remaining Credits Wall entries to use their corresponding logos.
- Render the logo inside each plaque above the title/caption.
- Keep the final wall minimal and museum-like rather than colorful or brand-heavy.

## Asset Rules

- Prefer transparent PNG or SVG logos from official/public sources.
- If logo sources vary in aspect ratio, normalize by fitting them inside a shared logo frame.
- Use CSS filtering or neutral SVG treatment so all plaques read as one system.

## UI Behavior

- Plaques keep their current hover/focus motion.
- Logo is decorative support; title and caption remain readable text.
- No new interaction model is added.

## Files Likely Affected

- `public/assets/cases/credits-wall/*`
- `src/content/caseMedia.ts`
- `src/ui/ChapterCaseMedia.tsx`
- `src/styles/global.css`

## Verification

- Credits Wall shows real logos for the remaining brands.
- Trigger Music is no longer listed.
- Logos look visually balanced across the wall.
- Existing tests and production build still pass.
