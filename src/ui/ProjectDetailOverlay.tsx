import type { ProjectMediaDetail } from "../scene/sceneTypes";

interface ProjectDetailOverlayProps {
  media: ProjectMediaDetail | null;
  onClose: () => void;
}

export function ProjectDetailOverlay({ media, onClose }: ProjectDetailOverlayProps) {
  if (!media) {
    return null;
  }

  return (
    <aside className="project-detail project-detail--viewer" aria-label={`${media.title} viewer`}>
      <button type="button" onClick={onClose} aria-label="Close media viewer">
        CLOSE
      </button>

      <div className="project-detail__viewer-shell">
        <div className="project-detail__viewer-frame">
          {media.type === "video" ? (
            <video src={media.src} controls playsInline preload="metadata" autoPlay />
          ) : (
            <img src={media.src} alt={media.title} />
          )}
        </div>

        <div className="project-detail__viewer-copy">
          <p>{media.caption}</p>
          <h2>{media.title}</h2>
        </div>
      </div>
    </aside>
  );
}
