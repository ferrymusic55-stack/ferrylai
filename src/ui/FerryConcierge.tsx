import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { conciergeOpening, conciergeOptions } from "../content/concierge";
import { portfolioContact } from "../content/contact";

export function FerryConcierge() {
  const [expanded, setExpanded] = useState(false);
  const [activeId, setActiveId] = useState<string>(conciergeOptions[0]?.id ?? "");
  const panelRef = useRef<HTMLDivElement | null>(null);
  const answerRef = useRef<HTMLDivElement | null>(null);

  const activeOption = conciergeOptions.find((option) => option.id === activeId) ?? conciergeOptions[0];
  const canUseMatchMedia =
    typeof window !== "undefined" && typeof window.matchMedia === "function";

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) {
      return;
    }

    if (!expanded) {
      gsap.set(panel, { clearProps: "all" });
      return;
    }

    if (!canUseMatchMedia) {
      gsap.fromTo(
        panel,
        { autoAlpha: 0, y: 14, scale: 0.985 },
        { autoAlpha: 1, y: 0, scale: 1, duration: 0.42, ease: "power2.out", overwrite: "auto" }
      );
      return;
    }

    const mm = gsap.matchMedia();
    mm.add(
      {
        reduceMotion: "(prefers-reduced-motion: reduce)"
      },
      (context) => {
        const { reduceMotion } = context.conditions as { reduceMotion: boolean };

        gsap.fromTo(
          panel,
          { autoAlpha: reduceMotion ? 1 : 0, y: reduceMotion ? 0 : 14, scale: reduceMotion ? 1 : 0.985 },
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: reduceMotion ? 0 : 0.42,
            ease: "power2.out",
            overwrite: "auto"
          }
        );

        return () => undefined;
      }
    );

    return () => mm.revert();
  }, [canUseMatchMedia, expanded]);

  useEffect(() => {
    const answer = answerRef.current;
    if (!answer || !expanded) {
      return;
    }

    if (!canUseMatchMedia) {
      gsap.fromTo(
        answer,
        { autoAlpha: 0, y: 12 },
        { autoAlpha: 1, y: 0, duration: 0.3, ease: "power2.out", overwrite: "auto" }
      );
      return;
    }

    const mm = gsap.matchMedia();
    mm.add(
      {
        reduceMotion: "(prefers-reduced-motion: reduce)"
      },
      (context) => {
        const { reduceMotion } = context.conditions as { reduceMotion: boolean };

        gsap.fromTo(
          answer,
          { autoAlpha: reduceMotion ? 1 : 0, y: reduceMotion ? 0 : 12 },
          {
            autoAlpha: 1,
            y: 0,
            duration: reduceMotion ? 0 : 0.3,
            ease: "power2.out",
            overwrite: "auto"
          }
        );

        return () => undefined;
      }
    );

    return () => mm.revert();
  }, [activeId, canUseMatchMedia, expanded]);

  return (
    <aside
      className={`ferry-concierge ${expanded ? "ferry-concierge--expanded" : ""}`}
      aria-label="Contact concierge"
    >
      <button
        type="button"
        className="ferry-concierge__toggle"
        onClick={() => setExpanded((value) => !value)}
        aria-expanded={expanded}
        aria-label={expanded ? "Collapse contact panel" : "Open contact panel"}
      >
        <span>CONTACT</span>
        <i>{expanded ? "−" : "+"}</i>
      </button>

      {expanded ? (
        <div className="ferry-concierge__panel" ref={panelRef}>
          <div className="ferry-concierge__intro">
            <span className="ferry-concierge__eyebrow">Quiet Concierge</span>
            <p>{conciergeOpening}</p>
          </div>

          <div className="ferry-concierge__options" role="tablist" aria-label="Ferry AI topics">
            {conciergeOptions.map((option) => (
              <button
                key={option.id}
                type="button"
                className={`ferry-concierge__option ${
                  activeOption.id === option.id ? "ferry-concierge__option--active" : ""
                }`}
                onClick={() => setActiveId(option.id)}
                aria-pressed={activeOption.id === option.id}
              >
                {option.label}
              </button>
            ))}
          </div>

          <div className="ferry-concierge__answer" ref={answerRef}>
            <strong>{activeOption.title}</strong>
            {activeOption.reply.map((line) => (
              <p key={line}>{line}</p>
            ))}

            {activeOption.id === "contact-ferry" ? (
              <div className="ferry-concierge__contact-cards">
                <article className="ferry-concierge__contact-card">
                  <div className="ferry-concierge__contact-meta">
                    <strong>{portfolioContact.xiaohongshu.title}</strong>
                    <span>{portfolioContact.xiaohongshu.handle}</span>
                  </div>
                  <img
                    src={portfolioContact.xiaohongshu.image}
                    alt="Ferry Lai Xiaohongshu contact card"
                    loading="lazy"
                  />
                </article>

                <article className="ferry-concierge__contact-card ferry-concierge__contact-card--qr">
                  <div className="ferry-concierge__contact-meta">
                    <strong>{portfolioContact.wechat.title}</strong>
                    <span>{portfolioContact.wechat.handle}</span>
                  </div>
                  <img
                    src={portfolioContact.wechat.image}
                    alt="Ferry Lai WeChat contact QR"
                    loading="lazy"
                  />
                </article>
              </div>
            ) : null}

            {activeOption.id === "contact-ferry" ? (
              <div className="ferry-concierge__contact-email">
                <strong>Email</strong>
                <a href="mailto:info@trimusic.cn">info@trimusic.cn</a>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </aside>
  );
}
