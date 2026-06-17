import * as THREE from "three";
import type { ChapterContent } from "./sceneTypes";

export function createMediaPlane(chapter: ChapterContent, index: number) {
  const geometry = new THREE.PlaneGeometry(1.8, 1);
  const material = new THREE.MeshBasicMaterial({
    color: 0xf4f1eb,
    transparent: true,
    opacity: 0.18,
    side: THREE.DoubleSide,
  });
  const mesh = new THREE.Mesh(geometry, material);

  mesh.name = `media-plane-${chapter.id}-${index}`;
  mesh.position.set((index - 1) * 2.2, 0.5 + index * 0.24, -2 - index * 0.3);
  mesh.rotation.y = (index - 1) * 0.16;

  return mesh;
}
