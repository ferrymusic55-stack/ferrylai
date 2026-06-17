import { type CSSProperties, type PointerEvent, type WheelEvent, useEffect, useMemo, useRef, useState } from "react";
import { chapters } from "../content/chapters";
import type { ChapterId, ProjectMediaDetail } from "../scene/sceneTypes";
import { ChapterBackdrop } from "../ui/ChapterBackdrop";
import { FerryConcierge } from "../ui/FerryConcierge";
import { MinimalHud } from "../ui/MinimalHud";
import { MenuOverlay } from "../ui/MenuOverlay";
import { ProjectDetailOverlay } from "../ui/ProjectDetailOverlay";
import "../styles/hud.css";
import "../styles/overlays.css";

const chapterIds = new Set<ChapterId>(chapters.map((chapter) => chapter.id));
const CHAPTER_TRAVEL_MS = 940;
const WHEEL_NAV_THRESHOLD = 40;
const WHEEL_NAV_LOCK_MS = 760;

function getChapterIdFromHash(): ChapterId {
  if (typeof window === "undefined") {
    return "origin";
  }

  const hashId = window.location.hash.replace("#", "") as ChapterId;
  return chapterIds.has(hashId) ? hashId : "origin";
}

export function AppShell() {
  const [currentChapterId, setCurrentChapterId] = useState<ChapterId>(getChapterIdFromHash);
  const [previousChapterId, setPreviousChapterId] = useState<ChapterId | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeMedia, setActiveMedia] = useState<ProjectMediaDetail | null>(null);
  const wheelLockRef = useRef(false);

  const currentChapterIndex = useMemo(
    () => Math.max(chapters.findIndex((chapter) => chapter.id === currentChapterId), 0),
    [currentChapterId]
  );
  const currentChapter = chapters[currentChapterIndex];

  useEffect(() => {
    if (typeof window !== "undefined" && !chapterIds.has(window.location.hash.replace("#", "") as ChapterId)) {
      window.history.replaceState(null, "", "#origin");
    }
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      const nextChapterId = getChapterIdFromHash();
      setCurrentChapterId((currentId) => {
        if (currentId !== nextChapterId) {
          setPreviousChapterId(currentId);
        }
        return nextChapterId;
      });
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  useEffect(() => {
    if (!previousChapterId) {
      return;
    }

    const timer = window.setTimeout(() => {
      setPreviousChapterId(null);
    }, CHAPTER_TRAVEL_MS);

    return () => window.clearTimeout(timer);
  }, [previousChapterId]);

  const navigateToChapter = (chapterId: ChapterId) => {
    if (chapterId === currentChapterId) {
      setMenuOpen(false);
      return;
    }

    setPreviousChapterId(currentChapterId);
    setCurrentChapterId(chapterId);
    setMenuOpen(false);

    if (typeof window !== "undefined") {
      window.history.pushState(null, "", `#${chapterId}`);
    }
  };

  const navigateToNextChapter = () => {
    const nextIndex = (currentChapterIndex + 1) % chapters.length;
    navigateToChapter(chapters[nextIndex].id);
  };

  const navigateToPreviousChapter = () => {
    const previousIndex = (currentChapterIndex - 1 + chapters.length) % chapters.length;
    navigateToChapter(chapters[previousIndex].id);
  };

  const handleWheelNavigation = (event: WheelEvent<HTMLElement>) => {
    if (menuOpen || wheelLockRef.current || activeMedia) {
      return;
    }

    const target = event.target as HTMLElement | null;
    if (target?.closest(".chapter-case-media__item")) {
      return;
    }

    if (Math.abs(event.deltaY) < WHEEL_NAV_THRESHOLD) {
      return;
    }

    wheelLockRef.current = true;
    window.setTimeout(() => {
      wheelLockRef.current = false;
    }, WHEEL_NAV_LOCK_MS);

    if (event.deltaY > 0) {
      if (currentChapterIndex === chapters.length - 1) {
        navigateToChapter("origin");
        return;
      }
      navigateToNextChapter();
      return;
    }

    navigateToPreviousChapter();
  };

  const updatePointerGlow = (event: PointerEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty("--pointer-x", `${event.clientX}px`);
    event.currentTarget.style.setProperty("--pointer-y", `${event.clientY}px`);
  };

  return (
    <main
      className="experience-shell"
      data-testid="experience-shell"
      onPointerMove={updatePointerGlow}
      onWheel={handleWheelNavigation}
      style={{ "--pointer-x": "50vw", "--pointer-y": "50vh" } as CSSProperties}
    >
      <ChapterBackdrop
        chapter={currentChapter}
        previousChapter={
          previousChapterId ? chapters.find((chapter) => chapter.id === previousChapterId) ?? null : null
        }
        onOpenMedia={setActiveMedia}
      />

      <MinimalHud
        currentChapterIndex={currentChapterIndex}
        totalChapters={chapters.length}
        onOpenMenu={() => setMenuOpen(true)}
        onHome={() => navigateToChapter("origin")}
      />

      {menuOpen ? (
        <MenuOverlay
          chapters={chapters}
          currentChapterId={currentChapter.id}
          onSelectChapter={navigateToChapter}
          onClose={() => setMenuOpen(false)}
        />
      ) : null}

      <FerryConcierge />

      <ProjectDetailOverlay media={activeMedia} onClose={() => setActiveMedia(null)} />
    </main>
  );
}
