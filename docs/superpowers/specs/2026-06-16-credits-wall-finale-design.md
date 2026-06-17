# Credits Wall Finale Design

## Goal

Redesign the `Credits Wall` chapter so it feels like the final room of a premium exhibition rather than a loose proof board. The new wall should look visually unified, stronger in hierarchy, and more convincing to clients or bosses reviewing Ferry's portfolio.

## Why This Change

The current credits wall has two visible problems:

1. The final chapter does not land with enough visual authority.
2. The displayed logo assets vary too much in size, proportion, and visual density, which makes the wall feel inconsistent.

The redesign solves this by replacing the current mixed-image strip with a curated, uniform “brand plaque wall” that uses consistent sizing, typography, and material treatment.

## Core Direction

Use a **Museum Grid Finale** approach.

The chapter should feel like a closing gallery installation:

- a structured wall of uniform brand plaques
- elegant monochrome treatment
- restrained motion
- one strong closing statement
- timeline and contact information treated as secondary layers

This is not a sponsor board and not a random logo dump. It should read as a curated archive of proof.

## Content Strategy

The wall should primarily use **verified organization / platform / institution names** that already exist in the portfolio copy or supported project materials, rendered as premium typographic plaques rather than raw inconsistent logos.

Recommended primary plaque set:

- Rolls-Royce
- Huawei
- DJI
- Carlsberg
- Mitsubishi Electric
- Garena
- Free Fire
- Universal Music
- Hong Kong Philharmonic
- Trigger Music Shanghai

Secondary supporting plaques may be used only to complete the composition, and should be capability-led rather than fake collaborators. Examples:

- Sonic Branding
- Game Music
- AI Music Training
- Orchestral Composition

The design must avoid inventing false client relationships. If a name cannot be supported by existing portfolio material or approved copy, it should not appear as a collaboration plaque.

## Layout

### Primary Layer

The main visual layer is a fixed-ratio plaque grid occupying the center-right or upper-middle region of the screen. Each plaque should share:

- the same outer dimensions
- the same monochrome palette
- the same border logic
- the same spacing rhythm

Plaques should be arranged in a gallery-style composition, not a rigid corporate dashboard. That means:

- mostly consistent alignment
- subtle scale variation limited to 2 sizes at most
- enough negative space to preserve a premium feeling

### Secondary Layer

The existing career timeline remains, but it should become quieter and more architectural:

- smaller type
- softer contrast
- stacked in one clean column
- clearly separated from the main plaque wall

It should support the wall, not compete with it.

### Tertiary Layer

The contact module remains available, but visually recedes:

- closed by default
- smaller resting footprint
- elegant expand animation
- placed where it does not collide with the plaque wall

## Visual Style

The plaques should feel like premium gallery labels or archival title cards.

Recommended treatment:

- matte charcoal or near-black surface
- thin pale border
- subtle inner gradient
- quiet glow or glass highlight only on hover / focus
- white or soft-warm off-white typography
- all brand names centered or optically centered

Avoid:

- full-color logos
- mismatched transparent PNG edges
- oversized icon marks
- sponsor-board energy
- bright neon or glossy ad-tech styling

## Motion and Interaction

The wall should move slowly and quietly, not theatrically.

Approved interaction behavior:

- plaques may have very subtle float or parallax drift
- hover adds slight lift, faint glow, or border emphasis
- clicking a plaque may bring it to the front, matching the current media-layer behavior
- no rapid carousel motion
- no marquee strip for this chapter

The overall chapter should preserve the site-wide smooth transition logic already in place.

## Chapter Copy Adjustment

The chapter headline and subtitle should shift from generic archive language to a stronger closing statement.

Direction:

- title should feel like a final proof statement
- subtitle should position the wall as selected collaborators, platforms, and long-term work proof

This copy should remain concise and in English.

## Data Model / Implementation Shape

The current `credits-wall` entry in `chapterCaseMedia` should stop behaving like a generic proof strip of mixed media files.

Instead:

- introduce a plaque-style media or proof item structure for the credits wall
- allow text-led plaques without needing real image files for every item
- keep existing component patterns where possible, but allow a chapter-specific rendering branch if that produces a cleaner result

Preferred implementation approach:

- keep the shared `ChapterCaseMedia` container
- add a dedicated visual mode for credits wall plaques
- avoid hacking logo normalization through CSS alone on arbitrary source images

## Testing

Verification should cover:

- plaque count renders correctly
- verified names appear in the final chapter
- no fake collaboration names are introduced unintentionally
- credits wall still supports click-to-front or equivalent emphasis interaction if retained
- build and existing UI tests continue to pass after the redesign

## Success Criteria

The redesign is successful if:

1. The final chapter feels visibly stronger than the current version.
2. The wall reads as curated proof, not random assets.
3. Brand / institution names feel visually unified despite different source identities.
4. The credits wall looks credible to business viewers.
5. Contact and timeline remain accessible without stealing focus from the finale wall.
