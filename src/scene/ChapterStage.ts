import * as THREE from "three";
import type { ChapterContent } from "./sceneTypes";
import { createMediaPlane } from "./mediaPlanes";

const moodColors: Record<ChapterContent["sceneMood"], number> = {
  "dark-gallery": 0x080808,
  "premium-luxury": 0x110e0a,
  "game-control-room": 0x070b10,
  "studio-craft": 0x0b0a09,
  "ai-music-lab": 0x080912,
  "orchestral-stage": 0x070707,
  "media-growth": 0x080b0a,
};

export function createChapterStage(chapter: ChapterContent) {
  const group = new THREE.Group();
  group.name = `chapter-stage-${chapter.id}`;

  const backdrop = new THREE.Mesh(
    new THREE.PlaneGeometry(12, 7),
    new THREE.MeshBasicMaterial({ color: moodColors[chapter.sceneMood] }),
  );
  backdrop.name = `chapter-backdrop-${chapter.id}`;
  backdrop.position.z = -5;
  group.add(backdrop);

  const lineMaterial = new THREE.LineBasicMaterial({
    color: 0xf4f1eb,
    transparent: true,
    opacity: 0.52,
  });
  const points = [
    new THREE.Vector3(-3, -1.2, -2),
    new THREE.Vector3(-1, 0.7, -2.4),
    new THREE.Vector3(1, -0.3, -2.2),
    new THREE.Vector3(3, 1.1, -2.6),
  ];
  const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(points), lineMaterial);
  line.name = `white-outline-${chapter.id}`;
  group.add(line);

  chapter.fragments?.slice(0, 3).forEach((_, index) => {
    group.add(createMediaPlane(chapter, index));
  });

  return group;
}
