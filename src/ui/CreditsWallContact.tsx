import { useState } from "react";
import type { ChapterId } from "../scene/sceneTypes";
import { portfolioContact } from "../content/contact";

interface CreditsWallContactProps {
  chapterId: ChapterId;
}

export function CreditsWallContact({ chapterId }: CreditsWallContactProps) {
  const [expanded, setExpanded] = useState(false);
  const isCreditsWall = chapterId === "credits-wall";

  return (
    <aside
      className={`credits-wall-contact credits-wall-contact--${chapterId} ${
        isCreditsWall ? "credits-wall-contact--finale" : "credits-wall-contact--floating"
      } ${expanded ? "credits-wall-contact--expanded" : ""}`}
      aria-label="Connect with Ferry Lai"
    >
      <button
        type="button"
        className="credits-wall-contact__toggle"
        onClick={() => setExpanded((value) => !value)}
        aria-expanded={expanded}
        aria-label={expanded ? "Collapse contact panel" : "Expand contact panel"}
      >
        <span>Connect</span>
        <i>{expanded ? "−" : "+"}</i>
      </button>

      {expanded ? (
        <>
          <div className="credits-wall-contact__intro">
            <p>Reach Ferry through Xiaohongshu or WeChat for collaboration and project conversations.</p>
          </div>

          <div className="credits-wall-contact__cards">
            <article className="credits-wall-contact__card">
              <div className="credits-wall-contact__meta">
                <strong>{portfolioContact.xiaohongshu.title}</strong>
                <span>{portfolioContact.xiaohongshu.handle}</span>
              </div>
              <img
                src={portfolioContact.xiaohongshu.image}
                alt="Ferry Lai Xiaohongshu card"
                loading="lazy"
              />
            </article>

            <article className="credits-wall-contact__card credits-wall-contact__card--qr">
              <div className="credits-wall-contact__meta">
                <strong>{portfolioContact.wechat.title}</strong>
                <span>{portfolioContact.wechat.handle}</span>
              </div>
              <img src={portfolioContact.wechat.image} alt="Ferry Lai WeChat QR code" loading="lazy" />
            </article>
          </div>
        </>
      ) : null}
    </aside>
  );
}
