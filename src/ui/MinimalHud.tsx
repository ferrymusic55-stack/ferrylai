interface MinimalHudProps {
  currentChapterIndex: number;
  totalChapters: number;
  onOpenMenu: () => void;
  onHome: () => void;
  hideProgress?: boolean;
}

export function MinimalHud({
  currentChapterIndex,
  totalChapters,
  onOpenMenu,
  onHome,
  hideProgress = false
}: MinimalHudProps) {
  const safeTotal = Math.max(totalChapters, 1);
  const progress = Math.round(((currentChapterIndex + 1) / safeTotal) * 100);
  const progressRatio = Math.max(Math.min((currentChapterIndex + 1) / safeTotal, 1), 0);
  const isLastChapter = currentChapterIndex === safeTotal - 1;

  return (
    <header className="minimal-hud" aria-label="Portfolio navigation">
      <button
        className="minimal-hud__identity"
        type="button"
        onClick={onHome}
        aria-label="Go home"
      >
        Ferry Lai
      </button>
      <div className="minimal-hud__center">Sonic Branding / Music Director</div>

      <button
        className="minimal-hud__menu"
        type="button"
        onClick={onOpenMenu}
        aria-label="Open menu"
      >
        MENU
      </button>

      {hideProgress ? null : (
        <div className="minimal-hud__progress" aria-label={`Chapter progress ${progress}%`}>
          <span className="minimal-hud__progress-track">
            <i
              className="minimal-hud__progress-fill"
              style={{ transform: `scaleX(${progressRatio})` }}
            />
          </span>
        </div>
      )}

      <div
        className={`minimal-hud__scroll-hint ${
          isLastChapter ? "minimal-hud__scroll-hint--up" : "minimal-hud__scroll-hint--down"
        }`}
        aria-hidden="true"
      >
        <span />
      </div>
    </header>
  );
}
