import { useEffect, useRef } from "react";
import * as THREE from "three";
import { chapters } from "../content/chapters";
import { createBookEntrance } from "./BookEntrance";
import { createChapterStage } from "./ChapterStage";

export function GalleryScene() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) {
      return;
    }

    if (/jsdom/i.test(window.navigator.userAgent)) {
      container.dataset.webglFallback = "true";
      return;
    }

    let frame = 0;
    let renderer: THREE.WebGLRenderer | null = null;

    try {
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(
        45,
        container.clientWidth / container.clientHeight,
        0.1,
        100,
      );
      camera.position.set(0, 0.5, 5);

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(container.clientWidth, container.clientHeight);
      container.appendChild(renderer.domElement);

      const ambientLight = new THREE.AmbientLight(0xffffff, 1.1);
      scene.add(ambientLight);
      scene.add(createBookEntrance());
      scene.add(createChapterStage(chapters[1]));

      const render = () => {
        frame = window.requestAnimationFrame(render);
        renderer?.render(scene, camera);
      };
      render();

      const resize = () => {
        camera.aspect = container.clientWidth / container.clientHeight;
        camera.updateProjectionMatrix();
        renderer?.setSize(container.clientWidth, container.clientHeight);
      };
      window.addEventListener("resize", resize);

      return () => {
        window.cancelAnimationFrame(frame);
        window.removeEventListener("resize", resize);
        renderer?.dispose();
        renderer?.domElement.remove();
      };
    } catch {
      container.dataset.webglFallback = "true";
      return () => {
        window.cancelAnimationFrame(frame);
        renderer?.dispose();
        renderer?.domElement.remove();
      };
    }
  }, []);

  return <div className="gallery-scene" data-testid="gallery-scene" ref={containerRef} />;
}
