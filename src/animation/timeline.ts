import gsap from "gsap";
import type { ChapterTransition } from "./transitions";

export interface TransitionTargets {
  outgoing: HTMLElement;
  incoming: HTMLElement;
  title?: HTMLElement;
}

export function buildChapterTimeline(
  transition: ChapterTransition,
  targets: TransitionTargets
) {
  const timeline = gsap.timeline({ paused: true });

  timeline
    .to(targets.outgoing, {
      opacity: 0,
      filter: "blur(8px)",
      duration: 0.8,
      ease: "power2.inOut"
    })
    .set(targets.incoming, { opacity: 0, filter: "blur(10px)" })
    .to({}, { duration: transition.darkOverlapSeconds })
    .to(targets.incoming, {
      opacity: 1,
      filter: "blur(0px)",
      duration: 1,
      ease: "power2.out"
    });

  if (targets.title) {
    timeline.fromTo(
      targets.title,
      { opacity: 0, y: 18 },
      { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" },
      "-=0.8"
    );
  }

  return timeline;
}
