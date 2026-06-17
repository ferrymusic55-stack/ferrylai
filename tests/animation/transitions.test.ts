import {
  createChapterTransition,
  createEntranceTransition
} from "../../src/animation/transitions";

describe("transitions", () => {
  it("defines bullet-time entrance without glow", () => {
    expect(createEntranceTransition()).toEqual({
      name: "bullet-time-book-open",
      usesGlow: false,
      phases: [
        "freeze-environment",
        "orbit-to-page-gap",
        "physical-page-open",
        "pass-through-dark-gap",
        "draw-gallery-lines"
      ]
    });
  });

  it("defines natural fade between chapters", () => {
    expect(createChapterTransition("game-worlds", "music-production")).toEqual({
      from: "game-worlds",
      to: "music-production",
      mode: "soft-crossfade",
      darkOverlapSeconds: 0.6,
      cameraMotion: "subtle-drift"
    });
  });
});
