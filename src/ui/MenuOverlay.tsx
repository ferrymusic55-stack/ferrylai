import { type CSSProperties, type PointerEvent } from "react";
import type { ChapterContent } from "../scene/sceneTypes";

interface MenuOverlayProps {
  chapters: ChapterContent[];
  currentChapterId: ChapterContent["id"];
  onSelectChapter: (chapterId: ChapterContent["id"]) => void;
  onClose: () => void;
}

export function MenuOverlay({
  chapters,
  currentChapterId,
  onSelectChapter,
  onClose
}: MenuOverlayProps) {
  const updateMenuPointer = (event: PointerEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty("--menu-pointer-x", `${event.clientX}px`);
    event.currentTarget.style.setProperty("--menu-pointer-y", `${event.clientY}px`);
  };

  return (
    <aside
      className="menu-overlay"
      aria-label="Chapter menu"
      onPointerMove={updateMenuPointer}
      style={{ "--menu-pointer-x": "50vw", "--menu-pointer-y": "50vh" } as CSSProperties}
    >
      <button
        className="menu-overlay__close"
        type="button"
        onClick={onClose}
        aria-label="Close menu"
      >
        CLOSE
      </button>

      <nav className="menu-overlay__nav">
        {chapters.map((chapter, index) => (
          <a
            key={chapter.id}
            href={`#${chapter.id}`}
            className="menu-overlay__link"
            aria-current={chapter.id === currentChapterId ? "page" : undefined}
            onClick={(event) => {
              event.preventDefault();
              onSelectChapter(chapter.id);
            }}
          >
            <span>{String(index + 1).padStart(2, "0")}</span>
            {chapter.eyebrow}
          </a>
        ))}
      </nav>

      <address className="menu-overlay__contact">
        <span>Contact</span>
        <a href="mailto:hello@ferrylai.com">hello@ferrylai.com</a>
      </address>
    </aside>
  );
}
