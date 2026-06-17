export type ChapterId =
  | "origin"
  | "luxury-ritual"
  | "game-worlds"
  | "music-production"
  | "ai-music-systems"
  | "orchestral-stage"
  | "ip-growth-engine"
  | "credits-wall";

export type ContentDepth =
  | "detail-heavy"
  | "atmosphere-led"
  | "data-led"
  | "capability-led"
  | "proof-wall"
  | "cta";

export type SceneMood =
  | "dark-gallery"
  | "premium-luxury"
  | "game-control-room"
  | "studio-craft"
  | "ai-music-lab"
  | "orchestral-stage"
  | "media-growth";

export interface ChapterMetric {
  label: string;
  value: string;
  details?: string;
}

export interface ProjectFragment {
  title: string;
  role: string;
  description: string;
}

export interface ProjectMediaDetail {
  type: "image" | "video";
  src: string;
  title: string;
  caption: string;
}

export interface ChapterContent {
  id: ChapterId;
  eyebrow: string;
  title: string;
  subtitle: string;
  contentDepth: ContentDepth;
  sceneMood: SceneMood;
  positioning?: string;
  body: string[];
  metrics?: ChapterMetric[];
  fragments?: ProjectFragment[];
}

export interface ChapterVisualAsset {
  poster: string;
  loopVideo?: string;
  videos: string[];
}
