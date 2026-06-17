import type { ChapterId } from "../scene/sceneTypes";

export interface EntranceTransition {
  name: "bullet-time-book-open";
  usesGlow: false;
  phases: [
    "freeze-environment",
    "orbit-to-page-gap",
    "physical-page-open",
    "pass-through-dark-gap",
    "draw-gallery-lines"
  ];
}

export interface ChapterTransition {
  from: ChapterId;
  to: ChapterId;
  mode: "soft-crossfade";
  darkOverlapSeconds: 0.6;
  cameraMotion: "subtle-drift";
}

export function createEntranceTransition(): EntranceTransition {
  return {
    name: "bullet-time-book-open",
    usesGlow: false,
    phases: [
      "freeze-environment",
      "orbit-to-page-gap",
      "physical-page-open",
      "pass-through-dark-gap",
      "draw-gallery-lines"
    ]
  };
}

export function createChapterTransition(
  from: ChapterId,
  to: ChapterId
): ChapterTransition {
  return {
    from,
    to,
    mode: "soft-crossfade",
    darkOverlapSeconds: 0.6,
    cameraMotion: "subtle-drift"
  };
}
