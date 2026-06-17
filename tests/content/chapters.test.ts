import { chapters } from "../../src/content/chapters";
import { chapterCaseMedia } from "../../src/content/caseMedia";
import { portfolioContact } from "../../src/content/contact";

describe("chapters", () => {
  it("uses the approved commercial chapter order", () => {
    expect(chapters.map((chapter) => chapter.id)).toEqual([
      "origin",
      "luxury-ritual",
      "game-worlds",
      "music-production",
      "ai-music-systems",
      "orchestral-stage",
      "ip-growth-engine",
      "credits-wall"
    ]);
  });

  it("keeps all public copy in English", () => {
    const serialized = JSON.stringify(chapters);
    expect(serialized).not.toMatch(/[\u4e00-\u9fff]/);
  });

  it("marks the intended chapter depth", () => {
    const byId = Object.fromEntries(
      chapters.map((chapter) => [chapter.id, chapter])
    );
    expect(byId.origin.contentDepth).toBe("detail-heavy");
    expect(byId["luxury-ritual"].contentDepth).toBe("atmosphere-led");
    expect(byId["game-worlds"].contentDepth).toBe("data-led");
    expect(byId["ip-growth-engine"].positioning).toBe("portfolio capability");
  });

  it("uses the approved commercial metrics", () => {
    const byId = Object.fromEntries(
      chapters.map((chapter) => [chapter.id, chapter])
    );

    expect(byId["luxury-ritual"].metrics).toContainEqual({
      label: "Sound Recall",
      value: "+40%"
    });
    expect(byId["ai-music-systems"].metrics).toContainEqual({
      label: "Budget Efficiency",
      value: "+200%"
    });
    expect(byId["ip-growth-engine"].metrics).toBeUndefined();
  });

  it("describes IP Growth Engine as capability areas instead of numeric proof", () => {
    const byId = Object.fromEntries(
      chapters.map((chapter) => [chapter.id, chapter])
    );

    expect(byId["ip-growth-engine"].subtitle).toContain("artist development");
    expect(byId["ip-growth-engine"].subtitle).toContain("music festivals");
    expect(byId["ip-growth-engine"].subtitle).toContain("management");
    expect(byId["ip-growth-engine"].subtitle).toContain("creator operations");
    expect(byId["ip-growth-engine"].fragments?.map((fragment) => fragment.title)).toEqual([
      "Artist Development",
      "Music Festivals",
      "Music Management",
      "Creator Operations"
    ]);
  });

  it("maps categorized personal media into every chapter", () => {
    for (const chapter of chapters) {
      expect(chapterCaseMedia[chapter.id]?.items.length).toBeGreaterThan(0);
    }

    expect(chapterCaseMedia["luxury-ritual"]?.items).toHaveLength(2);
    expect(chapterCaseMedia["ai-music-systems"]?.items.some((item) => item.type === "video")).toBe(true);
    expect(chapterCaseMedia["orchestral-stage"]?.items.some((item) => item.type === "video")).toBe(true);
  });

  it("uses stronger finale copy for the credits wall", () => {
    const creditsWall = chapters.find((chapter) => chapter.id === "credits-wall");

    expect(creditsWall?.title).toBe("Selected proof, long-term collaborators, and cultural platforms.");
    expect(creditsWall?.subtitle).toBe(
      "A closing wall of brands, institutions, platforms, and roles built across Ferry's music journey."
    );
  });

  it("uses a curated credits wall plaque set with verified names", () => {
    const creditsWallItems = chapterCaseMedia["credits-wall"]?.items ?? [];
    const titles = creditsWallItems.map((item) => item.title);

    expect(creditsWallItems).toHaveLength(10);
    expect(titles).toEqual([
      "Rolls-Royce",
      "Huawei",
      "DJI",
      "Carlsberg",
      "Mitsubishi Electric",
      "Garena",
      "Free Fire",
      "Universal Music",
      "Hong Kong Philharmonic",
      "Trigger Music Shanghai"
    ]);
  });

  it("exposes curated contact assets for the credits wall finale", () => {
    expect(portfolioContact.xiaohongshu.handle).toBe("ferry_producer");
    expect(portfolioContact.xiaohongshu.image).toMatch(/xiaohongshu-card\.jpg$/);
    expect(portfolioContact.wechat.image).toMatch(/wechat-qr\.jpg$/);
  });
});
