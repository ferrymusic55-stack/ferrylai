import type { ChapterId, ProjectMediaDetail } from "../scene/sceneTypes";
import { chapterCaseMedia } from "../content/caseMedia";
import { useEffect, useState, type CSSProperties } from "react";

interface ChapterCaseMediaProps {
  chapterId: ChapterId;
  onOpenMedia?: (media: ProjectMediaDetail) => void;
}

export function ChapterCaseMedia({ chapterId, onOpenMedia }: ChapterCaseMediaProps) {
  const mediaSet = chapterCaseMedia[chapterId];
  const [activeIndex, setActiveIndex] = useState(0);

  if (!mediaSet?.items.length) {
    return null;
  }

  useEffect(() => {
    setActiveIndex(0);
  }, [chapterId]);

  const isCreditsWallPlaques =
    chapterId === "credits-wall" &&
    mediaSet.items.every((item) => item.presentation === "plaque");

  const isCreditsWallRibbon =
    chapterId === "credits-wall" &&
    mediaSet.items.every((item) => item.presentation === "ribbon");

  if (isCreditsWallRibbon) {
    const rows = [
      mediaSet.items.slice(0, 3),
      mediaSet.items.slice(3, 6),
      mediaSet.items.slice(6, 9),
    ];

    return (
      <div
        className={`chapter-case-media chapter-case-media--${chapterId} chapter-case-media--ribbon-wall`}
        key={chapterId}
        aria-label={`${chapterId} case media`}
      >
        {rows.map((row, rowIndex) => (
          <div
            className={`chapter-case-media__ribbon chapter-case-media__ribbon--${rowIndex + 1}`}
            key={`ribbon-${rowIndex}`}
          >
            <div className="chapter-case-media__ribbon-track">
              {[...row, ...row].map((item, index) => {
                const originalIndex = mediaSet.items.findIndex((entry) => entry.title === item.title);
                const isActive = activeIndex === originalIndex;

                return (
                  <button
                    type="button"
                    aria-label={`Focus ${item.title}`}
                    className={`chapter-case-media__ribbon-logo ${
                      isActive ? "chapter-case-media__ribbon-logo--active" : ""
                    }`}
                    key={`${item.title}-${rowIndex}-${index}`}
                    onClick={() => setActiveIndex(originalIndex)}
                  >
                    <img src={item.src} alt="" loading={rowIndex === 0 && index < 3 ? "eager" : "lazy"} />
                    <span className="chapter-case-media__sr-only">{item.title}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (isCreditsWallPlaques) {
    return (
      <div
        className={`chapter-case-media chapter-case-media--${chapterId} chapter-case-media--plaques`}
        key={chapterId}
        aria-label={`${chapterId} case media`}
      >
        {mediaSet.items.map((item, index) => (
          <button
            type="button"
            aria-label={`Focus ${item.title}`}
            className={`chapter-case-media__plaque ${
              activeIndex === index ? "chapter-case-media__plaque--active" : ""
            }`}
            key={`${item.title}-${index}`}
            style={
              {
                "--case-delay": `${index * 70}ms`,
                "--case-layer": activeIndex === index ? mediaSet.items.length + 2 : index + 1,
              } as CSSProperties
            }
            onClick={() => setActiveIndex(index)}
          >
            <span className="chapter-case-media__plaque-logo-frame" aria-hidden="true">
              <img
                className="chapter-case-media__plaque-logo"
                src={item.src}
                alt=""
                loading={index < 3 ? "eager" : "lazy"}
              />
            </span>
            <span className="chapter-case-media__plaque-title">{item.title}</span>
            <span className="chapter-case-media__plaque-caption">{item.caption}</span>
          </button>
        ))}
      </div>
    );
  }

  return (
    <div
      className={`chapter-case-media chapter-case-media--${chapterId} chapter-case-media--${mediaSet.layout}`}
      key={chapterId}
      aria-label={`${chapterId} case media`}
    >
      {mediaSet.items.map((item, index) => (
        <button
          type="button"
          aria-label={`Focus ${item.title}`}
          className={`chapter-case-media__item chapter-case-media__item--${item.emphasis ?? "supporting"} ${
            activeIndex === index ? "chapter-case-media__item--active" : ""
          }`}
          key={`${item.src}-${index}`}
          style={
            {
              "--case-delay": `${index * 130}ms`,
              "--case-layer": activeIndex === index ? mediaSet.items.length + 2 : index + 1,
            } as CSSProperties
          }
          onClick={() => setActiveIndex(index)}
        >
          <div className="chapter-case-media__frame">
            {item.type === "video" ? (
              <video src={item.src} muted autoPlay loop playsInline preload="metadata" />
            ) : (
              <img src={item.src} alt={item.title} loading={index === 0 ? "eager" : "lazy"} />
            )}
          </div>
          <figcaption>
            <strong>{item.title}</strong>
            <span>{item.caption}</span>
          </figcaption>
          <span
            className="chapter-case-media__open-hit"
            onClick={(event) => {
              event.stopPropagation();
              onOpenMedia?.({
                type: item.type,
                src: item.src,
                title: item.title,
                caption: item.caption
              });
            }}
            aria-hidden="true"
          />
        </button>
      ))}
    </div>
  );
}
