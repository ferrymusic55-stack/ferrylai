import type { ChapterId } from "../scene/sceneTypes";

const publicAsset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

export interface ChapterCaseMediaItem {
  type: "image" | "video";
  src: string;
  title: string;
  caption: string;
  emphasis?: "hero" | "supporting" | "proof";
  presentation?: "default" | "plaque" | "ribbon";
}

export interface ChapterCaseMediaSet {
  layout: "portrait" | "single-frame" | "cluster" | "proof-strip" | "video-stage";
  items: ChapterCaseMediaItem[];
}

export const chapterCaseMedia: Partial<Record<ChapterId, ChapterCaseMediaSet>> = {
  origin: {
    layout: "portrait",
    items: [
      {
        type: "image",
        src: publicAsset("assets/cases/origin/origin-profile.jpg"),
        title: "Ferry Lai",
        caption: "Composer / Music Director",
        emphasis: "hero",
      },
    ],
  },
  "luxury-ritual": {
    layout: "cluster",
    items: [
      {
        type: "image",
        src: publicAsset("assets/cases/luxury-ritual/rolls-royce-launch.jpg"),
        title: "Rolls-Royce Launch",
        caption: "Sound recall +40%",
        emphasis: "hero",
      },
      {
        type: "image",
        src: publicAsset("assets/cases/luxury-ritual/rolls-royce-live-stage.jpg"),
        title: "Live Luxury Ritual",
        caption: "Performance-led reveal moment",
        emphasis: "supporting",
      },
    ],
  },
  "game-worlds": {
    layout: "cluster",
    items: [
      {
        type: "image",
        src: publicAsset("assets/cases/game-worlds/free-fire-fifth.png"),
        title: "Free Fire",
        caption: "Global game music campaign",
        emphasis: "hero",
      },
      {
        type: "image",
        src: publicAsset("assets/cases/game-worlds/game-campaign-01.jpg"),
        title: "Crossover Worlds",
        caption: "Campaign scale and fan memory",
        emphasis: "supporting",
      },
      {
        type: "image",
        src: publicAsset("assets/cases/game-worlds/game-campaign-02.jpg"),
        title: "Player Culture",
        caption: "Music-led engagement moments",
        emphasis: "proof",
      },
    ],
  },
  "music-production": {
    layout: "cluster",
    items: [
      {
        type: "image",
        src: publicAsset("assets/cases/music-production/music-production-04.png"),
        title: "Production Showcase",
        caption: "Latest artist-facing production proof",
        emphasis: "hero",
      },
      {
        type: "image",
        src: publicAsset("assets/cases/music-production/music-production-01.png"),
        title: "Full-cycle Production",
        caption: "Composition to release direction",
        emphasis: "supporting",
      },
      {
        type: "image",
        src: publicAsset("assets/cases/music-production/music-production-02.jpg"),
        title: "Artist Session",
        caption: "Vocal and emotional detail",
        emphasis: "proof",
      },
    ],
  },
  "ai-music-systems": {
    layout: "cluster",
    items: [
      {
        type: "image",
        src: publicAsset("assets/cases/ai-music-systems/chichi-citypop.png"),
        title: "chichi Citypop",
        caption: "AI music training system",
        emphasis: "hero",
      },
      {
        type: "video",
        src: publicAsset("assets/cases/ai-music-systems/chichi-lonely.mp4"),
        title: "Model Output",
        caption: "Virtual music workflow",
        emphasis: "supporting",
      },
      {
        type: "image",
        src: publicAsset("assets/cases/ai-music-systems/chichi-02.png"),
        title: "Virtual Artist",
        caption: "Style, memory, and voice design",
        emphasis: "proof",
      },
    ],
  },
  "orchestral-stage": {
    layout: "video-stage",
    items: [
      {
        type: "video",
        src: publicAsset("assets/cases/orchestral-stage/ferry-orchestra.mp4"),
        title: "Hong Kong Philharmonic",
        caption: "Original orchestral production",
        emphasis: "hero",
      },
      {
        type: "image",
        src: publicAsset("assets/cases/orchestral-stage/orchestra-01.jpg"),
        title: "Stage Detail",
        caption: "Live musicians and cinematic scale",
        emphasis: "supporting",
      },
      {
        type: "image",
        src: publicAsset("assets/cases/orchestral-stage/orchestra-02.jpg"),
        title: "Performance Memory",
        caption: "Atmosphere-led composition",
        emphasis: "proof",
      },
    ],
  },
  "ip-growth-engine": {
    layout: "video-stage",
    items: [
      {
        type: "video",
        src: publicAsset("assets/cases/ip-growth-engine/ip-growth-engine-video.mp4"),
        title: "IP Growth Engine",
        caption: "Music content systems and platform-native growth",
        emphasis: "hero",
      },
      {
        type: "image",
        src: publicAsset("assets/cases/ip-growth-engine/ip-growth-01.jpg"),
        title: "Campaign Surface",
        caption: "Artist-facing promotion execution",
        emphasis: "supporting",
      },
      {
        type: "image",
        src: publicAsset("assets/cases/ip-growth-engine/ip-growth-02.jpg"),
        title: "Growth Proof",
        caption: "Audience and release amplification",
        emphasis: "proof",
      },
    ],
  },
  "credits-wall": {
    layout: "proof-strip",
    items: [
      {
        type: "image",
        src: publicAsset("assets/cases/credits-wall/rolls-royce.jpeg"),
        title: "Rolls-Royce",
        caption: "",
        emphasis: "proof",
        presentation: "ribbon",
      },
      {
        type: "image",
        src: publicAsset("assets/cases/credits-wall/huawei.png"),
        title: "Huawei",
        caption: "",
        emphasis: "proof",
        presentation: "ribbon",
      },
      {
        type: "image",
        src: publicAsset("assets/cases/credits-wall/dji.png"),
        title: "DJI",
        caption: "",
        emphasis: "proof",
        presentation: "ribbon",
      },
      {
        type: "image",
        src: publicAsset("assets/cases/credits-wall/carlsberg.png"),
        title: "Carlsberg",
        caption: "",
        emphasis: "proof",
        presentation: "ribbon",
      },
      {
        type: "image",
        src: publicAsset("assets/cases/credits-wall/mitsubishi.svg"),
        title: "Mitsubishi Motors",
        caption: "",
        emphasis: "proof",
        presentation: "ribbon",
      },
      {
        type: "image",
        src: publicAsset("assets/cases/credits-wall/brand-01.png"),
        title: "Garena",
        caption: "",
        emphasis: "proof",
        presentation: "ribbon",
      },
      {
        type: "image",
        src: publicAsset("assets/cases/credits-wall/garena-free-fire.png"),
        title: "Free Fire",
        caption: "",
        emphasis: "proof",
        presentation: "ribbon",
      },
      {
        type: "image",
        src: publicAsset("assets/cases/credits-wall/universal-music.jpg"),
        title: "Universal Music",
        caption: "",
        emphasis: "proof",
        presentation: "ribbon",
      },
      {
        type: "image",
        src: publicAsset("assets/cases/credits-wall/hkphil.png"),
        title: "Hong Kong Philharmonic",
        caption: "",
        emphasis: "proof",
        presentation: "ribbon",
      },
    ],
  },
};
