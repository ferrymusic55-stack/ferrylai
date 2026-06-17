import type { ChapterId, ChapterVisualAsset } from "../scene/sceneTypes";

const publicAsset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

export interface ChapterAsset {
  chapterId: ChapterId;
  kind: "ui-poster" | "loop-video" | "photo-needed" | "project-media-needed";
  label: string;
  src?: string;
}

export const chapterAssets: ChapterAsset[] = [
  {
    chapterId: "origin",
    kind: "ui-poster",
    label: "Origin portrait and profile image",
    src: publicAsset("assets/ui/pic/origin.png"),
  },
  {
    chapterId: "luxury-ritual",
    kind: "ui-poster",
    label: "Luxury Ritual poster",
    src: publicAsset("assets/ui/pic/luxury-ritual.png"),
  },
  {
    chapterId: "game-worlds",
    kind: "ui-poster",
    label: "Game Worlds poster",
    src: publicAsset("assets/ui/pic/game-worlds.png"),
  },
  {
    chapterId: "music-production",
    kind: "ui-poster",
    label: "Music Production poster",
    src: publicAsset("assets/ui/pic/music-production.png"),
  },
  {
    chapterId: "ai-music-systems",
    kind: "ui-poster",
    label: "AI Music Systems poster",
    src: publicAsset("assets/ui/pic/ai-music-systems.png"),
  },
  {
    chapterId: "orchestral-stage",
    kind: "ui-poster",
    label: "Orchestral Stage poster",
    src: publicAsset("assets/ui/pic/orchestral-stage.png"),
  },
  {
    chapterId: "ip-growth-engine",
    kind: "ui-poster",
    label: "IP Growth Engine poster",
    src: publicAsset("assets/ui/pic/ip-growth-engine.png"),
  },
  {
    chapterId: "credits-wall",
    kind: "ui-poster",
    label: "Credits Wall poster",
    src: publicAsset("assets/ui/pic/credits-wall.png"),
  },
];

export const chapterVisualAssets: Record<ChapterId, ChapterVisualAsset> = {
  origin: {
    poster: publicAsset("assets/ui/pic/origin.png"),
    videos: [],
  },
  "luxury-ritual": {
    poster: publicAsset("assets/ui/pic/luxury-ritual.png"),
    loopVideo: publicAsset("assets/ui/chapter-loop/luxury-ritual.mp4"),
    videos: [publicAsset("assets/ui/chapter-loop/luxury-ritual.mp4")],
  },
  "game-worlds": {
    poster: publicAsset("assets/ui/pic/game-worlds.png"),
    loopVideo: publicAsset("assets/ui/chapter-loop/game-worlds.mp4"),
    videos: [publicAsset("assets/ui/chapter-loop/game-worlds.mp4")],
  },
  "music-production": {
    poster: publicAsset("assets/ui/pic/music-production.png"),
    loopVideo: publicAsset("assets/ui/chapter-loop/music-production.mp4"),
    videos: [publicAsset("assets/ui/chapter-loop/music-production.mp4")],
  },
  "ai-music-systems": {
    poster: publicAsset("assets/ui/pic/ai-music-systems.png"),
    loopVideo: publicAsset("assets/ui/chapter-loop/ai-music-systems.mp4"),
    videos: [publicAsset("assets/ui/chapter-loop/ai-music-systems.mp4")],
  },
  "orchestral-stage": {
    poster: publicAsset("assets/ui/pic/orchestral-stage.png"),
    loopVideo: publicAsset("assets/ui/chapter-loop/orchestral-stage.mp4"),
    videos: [publicAsset("assets/ui/chapter-loop/orchestral-stage.mp4")],
  },
  "ip-growth-engine": {
    poster: publicAsset("assets/ui/pic/ip-growth-engine.png"),
    loopVideo: publicAsset("assets/ui/chapter-loop/ip-growth-engine.mp4"),
    videos: [publicAsset("assets/ui/chapter-loop/ip-growth-engine.mp4")],
  },
  "credits-wall": {
    poster: publicAsset("assets/ui/pic/credits-wall.png"),
    loopVideo: publicAsset("assets/ui/chapter-loop/credits-wall.mp4"),
    videos: [publicAsset("assets/ui/chapter-loop/credits-wall.mp4")],
  },
};
