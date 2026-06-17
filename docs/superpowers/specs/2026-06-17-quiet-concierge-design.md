# Quiet Concierge Design

## Goal

Add two upgrades to the portfolio shell:

1. Replace the bottom-left chapter numbers with a refined visual progress bar.
2. Add a global `FERRY AI` concierge that feels premium, scripted, and conversion-oriented.

## Direction

The AI is not a generic chatbot. It behaves like a scripted client concierge that helps visitors quickly understand:

- project fit
- budget range
- working process
- how to contact Ferry directly

The existing `Connect` information becomes part of the concierge opening and contact branch.

## UX

### Progress Bar

- Lives in the bottom-left HUD position where the chapter counter currently sits.
- Uses a thin track and animated fill.
- Moves smoothly as chapters change.
- Keeps the overall HUD minimal and quiet.

### FERRY AI

- Fixed at the bottom-right across all chapters.
- Closed state is a small premium trigger labeled `FERRY AI`.
- Open state reveals:
  - one opening sentence
  - four quick actions
  - scripted answers shown in a conversation-like format

Opening line:

`I can help with collaborations, budget range, process, and the fastest way to reach Ferry directly.`

Quick actions:

- Project fit
- Budget range
- Working process
- Contact Ferry

## Content Behavior

Each quick action expands a scripted answer instead of accepting free text.

The tone should feel like Ferry speaking directly, but with slightly more structure and advisory clarity than a normal DM reply.

`Contact Ferry` should include the current Xiaohongshu and WeChat routes.

## Visual Style

- Same dark premium language as the site
- low-contrast glass / charcoal surfaces
- subtle borders
- no SaaS support widget look
- no cartoon AI bubble look

## Motion

Use restrained GSAP motion for:

- concierge panel entrance / exit
- answer card reveal
- progress bar fill transition

Motion should feel smoother and more intentional than plain CSS transitions, while staying subtle and respecting reduced-motion users.
