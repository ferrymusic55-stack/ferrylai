import { createFoleyManager, foleyEvents } from "../../src/audio/foley";

describe("foley manager", () => {
  it("does not include background music", () => {
    expect(foleyEvents.map((event) => event.id)).not.toContain("background-music");
  });

  it("stays muted until enabled", () => {
    const played: string[] = [];
    const manager = createFoleyManager((src) => played.push(src));

    manager.play("book-click");

    expect(played).toEqual([]);
  });

  it("plays short triggered sounds when enabled", () => {
    const played: string[] = [];
    const manager = createFoleyManager((src) => played.push(src));

    manager.setEnabled(true);
    manager.play("book-click");

    expect(played[0]).toMatch(/audio\/book-click\.mp3$/);
  });
});
