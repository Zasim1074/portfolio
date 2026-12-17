"use client";

import { useEffect, useRef } from "react";
import { profile } from "@/lib/data";

export function PortraitTransition() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const overlay = ref.current;
    const hero = document.querySelector<HTMLElement>(".studio-hero");
    const source = document.querySelector<HTMLImageElement>(".studio-portrait img");
    const target = document.querySelector<HTMLImageElement>(".reel-about-portrait img");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!overlay || !hero || !source || !target) return;
    const portraitFrame = target.closest<HTMLElement>(".reel-about-portrait");
    let frame = 0;
    const update = () => {
      frame = 0;
      if (window.matchMedia("(max-width: 700px)").matches) {
        overlay.hidden = true;
        document.documentElement.classList.remove("portrait-transition-active");
        portraitFrame?.style.removeProperty("--frame-slide");
        return;
      }
      const targetRect = target.getBoundingClientRect();
      const frameOffset = parseFloat(portraitFrame?.style.getPropertyValue("--frame-slide") || "0");
      const start = hero.offsetTop + hero.offsetHeight - window.innerHeight * 1.05;
      const mobile = window.matchMedia("(max-width: 700px)").matches;
      const end = Math.max(start + 1, targetRect.top + window.scrollY - window.innerHeight * (mobile ? 0.7 : 0.55));
      const progress = Math.max(0, Math.min(1, (window.scrollY - start) / (end - start)));
      if (portraitFrame) portraitFrame.style.setProperty("--frame-slide", `${motion.matches ? 0 : -320 * (1 - progress)}px`);
      const active = !motion.matches && progress > 0 && progress < 1;
      document.documentElement.classList.toggle("portrait-transition-active", active);
      overlay.hidden = !active;
      if (!active) return;
      const startRect = source.getBoundingClientRect();
      const mix = (a: number, b: number) => a + (b - a) * progress;
      overlay.style.left = `${mix(startRect.left, targetRect.left - frameOffset)}px`;
      overlay.style.top = `${mix(startRect.top, targetRect.top)}px`;
      overlay.style.width = `${mix(startRect.width, targetRect.width)}px`;
      overlay.style.height = `${mix(startRect.height, targetRect.height)}px`;
      overlay.style.setProperty("--portrait-turn", `${progress}`);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    motion.addEventListener("change", schedule);
    update();
    return () => { window.removeEventListener("scroll", schedule); window.removeEventListener("resize", schedule); motion.removeEventListener("change", schedule); if (frame) cancelAnimationFrame(frame); document.documentElement.classList.remove("portrait-transition-active"); portraitFrame?.style.removeProperty("--frame-slide"); };
  }, []);

  return <div ref={ref} className="portrait-transition" aria-hidden="true" hidden>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={profile.profileImageUrl} alt="" />
  </div>;
}
