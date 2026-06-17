export type FoleyEventId =
  | "book-hover"
  | "book-click"
  | "time-freeze"
  | "book-open"
  | "chapter-transition"
  | "media-hover"
  | "detail-open"
  | "menu-open";

export interface FoleyEvent {
  id: FoleyEventId;
  src: string;
  maxDurationSeconds: number;
  volume: number;
}

export interface FoleyManager {
  setEnabled(nextEnabled: boolean): void;
  isEnabled(): boolean;
  play(id: FoleyEventId): void;
}

const publicAudio = (path: string) => `${import.meta.env.BASE_URL}${path}`;

export const foleyEvents: FoleyEvent[] = [
  { id: "book-hover", src: publicAudio("audio/book-hover.mp3"), maxDurationSeconds: 0.5, volume: 0.18 },
  { id: "book-click", src: publicAudio("audio/book-click.mp3"), maxDurationSeconds: 0.4, volume: 0.28 },
  { id: "time-freeze", src: publicAudio("audio/time-freeze.mp3"), maxDurationSeconds: 0.8, volume: 0.2 },
  { id: "book-open", src: publicAudio("audio/book-open.mp3"), maxDurationSeconds: 1.5, volume: 0.24 },
  {
    id: "chapter-transition",
    src: publicAudio("audio/chapter-transition.mp3"),
    maxDurationSeconds: 1.2,
    volume: 0.2
  },
  { id: "media-hover", src: publicAudio("audio/media-hover.mp3"), maxDurationSeconds: 0.4, volume: 0.14 },
  { id: "detail-open", src: publicAudio("audio/detail-open.mp3"), maxDurationSeconds: 0.3, volume: 0.18 },
  { id: "menu-open", src: publicAudio("audio/menu-open.mp3"), maxDurationSeconds: 0.3, volume: 0.16 }
];

export function createFoleyManager(
  playSource: (src: string, volume: number) => void
): FoleyManager {
  let enabled = false;
  const registry = new Map(foleyEvents.map((event) => [event.id, event]));

  return {
    setEnabled(nextEnabled: boolean) {
      enabled = nextEnabled;
    },
    isEnabled() {
      return enabled;
    },
    play(id: FoleyEventId) {
      if (!enabled) {
        return;
      }

      const event = registry.get(id);
      if (!event) {
        return;
      }

      playSource(event.src, event.volume);
    }
  };
}
