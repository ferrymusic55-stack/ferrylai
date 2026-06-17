import { type CSSProperties, useEffect, useState } from "react";
import type { ChapterContent, ProjectMediaDetail } from "../scene/sceneTypes";
import { chapterVisualAssets } from "../content/assets";
import { ChapterCaseMedia } from "./ChapterCaseMedia";

interface ChapterBackdropProps {
  chapter: ChapterContent;
  previousChapter: ChapterContent | null;
  onOpenMedia?: (media: ProjectMediaDetail) => void;
}

interface MediaLayerProps {
  chapter: ChapterContent;
  className: string;
  preferPoster?: boolean;
}

function LoopVideo({ src, poster }: { src: string; poster: string }) {
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    setVideoReady(false);
  }, [src]);

  return (
    <video
      className={`chapter-backdrop__media-video ${videoReady ? "chapter-backdrop__media-video--ready" : ""}`}
      src={src}
      poster={poster}
      autoPlay
      muted
      loop
      preload="auto"
      playsInline
      onCanPlay={() => setVideoReady(true)}
    />
  );
}

function MediaLayer({ chapter, className, preferPoster = false }: MediaLayerProps) {
  const visual = chapterVisualAssets[chapter.id];
  const activeVideo = !preferPoster ? visual.loopVideo ?? visual.videos[0] ?? null : null;

  return (
    <div className={className}>
      <img className="chapter-backdrop__media-poster" src={visual.poster} alt="" aria-hidden="true" />
      {activeVideo ? <LoopVideo src={activeVideo} poster={visual.poster} /> : null}
    </div>
  );
}

export function ChapterBackdrop({ chapter, previousChapter, onOpenMedia }: ChapterBackdropProps) {
  const subtitleLines = chapter.subtitle.split("\n");

  return (
    <section
      className="chapter-backdrop"
      aria-labelledby={`${chapter.id}-title`}
      data-chapter={chapter.id}
      data-previous-chapter={previousChapter?.id ?? ""}
    >
      {previousChapter ? (
        <MediaLayer
          chapter={previousChapter}
          preferPoster
          className="chapter-backdrop__media chapter-backdrop__media--previous"
        />
      ) : null}
      <MediaLayer
        chapter={chapter}
        className={`chapter-backdrop__media ${
          previousChapter ? "chapter-backdrop__media--current" : "chapter-backdrop__media--rotating"
        }`}
      />
      <ChapterCaseMedia chapterId={chapter.id} onOpenMedia={onOpenMedia} />
      {previousChapter ? <div className="chapter-backdrop__particles" aria-hidden="true" /> : null}
      <div className="chapter-backdrop__veil" />
      <div className="chapter-backdrop__copy" key={chapter.id}>
        <p className="chapter-backdrop__eyebrow">{chapter.eyebrow}</p>
        <h1 id={`${chapter.id}-title`}>{chapter.title}</h1>
        <div className="chapter-backdrop__subtitle">
          {subtitleLines.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
        {chapter.metrics?.length ? (
          <div className="chapter-backdrop__metrics" aria-label={`${chapter.title} key metrics`}>
            {chapter.metrics.map((metric, index) => (
              <div
                className="chapter-backdrop__metric"
                key={`${metric.value}-${metric.label}`}
                style={{ "--metric-delay": `${260 + index * 90}ms` } as CSSProperties}
              >
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
                {metric.details ? <em>{metric.details}</em> : null}
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
