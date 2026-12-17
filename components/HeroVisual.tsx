"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

export function HeroVisual({ background = false }: { background?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || reduced || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const probe = document.createElement("canvas");
    if (!(probe.getContext("webgl2") || probe.getContext("webgl"))) return;
    let disposed = false;
    let cleanup = () => {};
    import("three").then((THREE) => {
      if (disposed) return;
      let renderer: import("three").WebGLRenderer;
      try { renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true }); } catch { return; }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
      camera.position.z = 7;
      const group = new THREE.Group();
      scene.add(group);
      const geometry = new THREE.IcosahedronGeometry(2.1, 2);
      const material = new THREE.MeshBasicMaterial({ color: 0xe8e8e8, wireframe: true, transparent: true, opacity: 0.2 });
      group.add(new THREE.Mesh(geometry, material));
      const ringGeometry = new THREE.TorusGeometry(2.55, 0.008, 8, 160);
      const ringMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.7 });
      const ring = new THREE.Mesh(ringGeometry, ringMaterial);
      ring.rotation.x = 1.1;
      if (!background) group.add(ring);
      const resize = () => {
        const { clientWidth, clientHeight } = canvas;
        if (!clientWidth || !clientHeight) return;
        renderer.setSize(clientWidth, clientHeight, false);
        camera.aspect = clientWidth / clientHeight;
        camera.updateProjectionMatrix();
      };
      const observer = new ResizeObserver(resize);
      observer.observe(canvas);
      resize();
      let frame = 0;
      const render = () => {
        group.rotation.y += 0.0015;
        group.rotation.x += ((window.scrollY / Math.max(window.innerHeight, 1)) * 0.25 - group.rotation.x) * 0.03;
        group.rotation.z += 0.0007;
        renderer.render(scene, camera);
        frame = requestAnimationFrame(render);
      };
      const visibility = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) { if (!frame) render(); }
        else { cancelAnimationFrame(frame); frame = 0; }
      });
      visibility.observe(canvas);
      cleanup = () => { cancelAnimationFrame(frame); visibility.disconnect(); observer.disconnect(); geometry.dispose(); material.dispose(); ringGeometry.dispose(); ringMaterial.dispose(); renderer.dispose(); };
    }).catch(() => {});
    return () => { disposed = true; cleanup(); };
  }, [reduced, background]);

  return <canvas ref={canvasRef} className="reel-canvas" aria-hidden="true" />;
}
