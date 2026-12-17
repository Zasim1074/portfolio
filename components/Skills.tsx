"use client";

import { useMobileEntrance } from "@/lib/hooks";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Database, Monitor, Server, TestTube2, Wrench } from "lucide-react";
import { skills } from "@/lib/data";

const ProjectsCylindricalCanvas = dynamic(
  () => import("@/components/ProjectsCylindricalCanvas").then((mod) => mod.ProjectsCylindricalCanvas),
  { ssr: false },
);

const skillIcons = {
  Frontend: Monitor,
  Backend: Server,
  Database,
  Testing: TestTube2,
  "Tools & Deployment": Wrench,
};

const totalTools = skills.reduce((sum, group) => sum + group.items.length, 0);

export function Skills() {
  const mobileEntrance = useMobileEntrance();
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const progressRef = useRef(0);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);

  const [reducedMotion, setReducedMotion] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const getTravelDistance = useCallback(() => {
    const track = trackRef.current;
    const viewport = viewportRef.current;
    if (!track || !viewport) return 0;
    return Math.max(0, track.scrollWidth - viewport.clientWidth);
  }, []);

  const applyCylindricalTransforms = useCallback(
    (progress: number) => {
      const viewport = viewportRef.current;
      const track = trackRef.current;
      if (!viewport || !track) return;

      const travel = getTravelDistance();
      const trackX = -progress * travel;
      const viewportWidth = viewport.clientWidth || 1;
      const viewportCenter = viewportWidth / 2;

      let closestIndex = 0;
      let closestDist = Infinity;

      cardRefs.current.forEach((card, index) => {
        if (!card) return;
        const cardLeft = card.offsetLeft;
        const cardWidth = card.offsetWidth || 1;
        const cardCenter = cardLeft + cardWidth / 2 + trackX;
        const distFromCenter = Math.abs(cardCenter - viewportCenter);

        if (distFromCenter < closestDist) {
          closestDist = distFromCenter;
          closestIndex = index;
        }

        if (reducedMotion) {
          card.style.transform = "";
          return;
        }

        const norm = Math.max(-1.4, Math.min(1.4, (cardCenter - viewportCenter) / (viewportWidth * 0.52)));
        const rotateY = -norm * 10;
        const translateZ = -(norm * norm) * 48;
        const translateY = 16 - norm * norm * 30;
        card.style.transform = `translate3d(0, ${translateY.toFixed(2)}px, ${translateZ.toFixed(2)}px) rotateY(${rotateY.toFixed(2)}deg)`;
      });

      setActiveIndex(closestIndex);
    },
    [getTravelDistance, reducedMotion],
  );

  useEffect(() => {
    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!section || !viewport || !track) return;

    if (reducedMotion) {
      gsap.set(track, { clearProps: "transform" });
      applyCylindricalTransforms(0);
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const tween = gsap.to(track, {
        x: () => -getTravelDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          pin: true,
          pinSpacing: true,
          scrub: 0.45,
          start: () => mobileEntrance ? "top " + (document.querySelector(".glass-header")?.getBoundingClientRect().height ?? 64) + "px" : "top top",
          end: () => `+=${Math.max(1, getTravelDistance())}`,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            progressRef.current = self.progress;
            applyCylindricalTransforms(self.progress);
          },
          onRefresh: (self) => {
            progressRef.current = self.progress;
            applyCylindricalTransforms(self.progress);
          },
        },
      });

      scrollTriggerRef.current = tween.scrollTrigger ?? null;
      applyCylindricalTransforms(0);
    }, sectionRef);

    let rafId = 0;
    let lastTrackWidth = track.scrollWidth;
    let lastViewportWidth = viewport.clientWidth;

    const handleResize = () => {
      const nextTrackWidth = track.scrollWidth;
      const nextViewportWidth = viewport.clientWidth;
      if (nextTrackWidth === lastTrackWidth && nextViewportWidth === lastViewportWidth) {
        return;
      }
      lastTrackWidth = nextTrackWidth;
      lastViewportWidth = nextViewportWidth;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    };

    const observer = new ResizeObserver(handleResize);
    observer.observe(track);
    observer.observe(viewport);
    window.addEventListener("resize", handleResize);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", handleResize);
      scrollTriggerRef.current = null;
      ctx.revert();
    };
  }, [applyCylindricalTransforms, getTravelDistance, reducedMotion, mobileEntrance]);

  const scrollToDomain = (index: number) => {
    const targetIdx = Math.max(0, Math.min(skills.length - 1, index));
    if (reducedMotion) {
      const viewport = viewportRef.current;
      const card = cardRefs.current[targetIdx];
      if (!viewport || !card) return;
      viewport.scrollTo({ left: card.offsetLeft - 24, behavior: "auto" });
      return;
    }

    const st = scrollTriggerRef.current;
    if (!st) return;
    const targetProgress = skills.length > 1 ? targetIdx / (skills.length - 1) : 0;
    const targetScrollY = st.start + targetProgress * (st.end - st.start);
    window.scrollTo({ top: targetScrollY, behavior: "smooth" });
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      scrollToDomain(activeIndex + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      scrollToDomain(activeIndex - 1);
    }
  };

  return (
    <div className="projects-exhibition-outer">
      <section
        id="skills"
        ref={sectionRef}
        aria-labelledby="skills-title"
        className="projects-exhibition"
      >
        {!reducedMotion && (
          <ProjectsCylindricalCanvas progressRef={progressRef} projectCount={skills.length} />
        )}

        {/* Stationary top exhibition header */}
        <motion.header className="projects-exhibition-header" initial={reducedMotion ? false : { x: -320, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} viewport={{ once: false, amount: mobileEntrance ? 0.05 : 0.15 }} transition={{ duration: reducedMotion ? 0 : mobileEntrance ? 0.35 : 0.65, ease: "easeOut" }}>
          <div className="flex w-full flex-wrap items-center justify-between gap-3">
            <span className="reel-section-label">{"// EXPERTISE"}</span>

          </div>
          <h2 id="skills-title">Technical Skills.</h2>
          <div className="skills-exhibition-tab-row">
          <div className="skills-exhibition-tabs" role="group" aria-label="Skill domains">
            {skills.map((group, index) => (
              <button
                key={group.group}
                type="button"
                onClick={() => scrollToDomain(index)}
                aria-pressed={activeIndex === index}
                className="skills-exhibition-tab"
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
                {group.group}
              </button>
            ))}
          </div>
            <span className="projects-exhibition-scroll-hint">
              {String(skills.length).padStart(2, "0")} DOMAINS · {totalTools} TOOLS
            </span>
          </div>
        </motion.header>

        {/* Horizontally scrolling 3D cylindrical track */}
        <div
          ref={viewportRef}
          className={`projects-exhibition-viewport skills-exhibition-viewport ${reducedMotion ? "projects-exhibition-viewport-reduced" : ""}`}
          tabIndex={0}
          role="region"
          aria-label="Technical skills across domains. Scroll vertically or use left and right arrow keys to browse."
          onKeyDown={handleKeyDown}
        >
          <div ref={trackRef} className="projects-exhibition-track">
            {skills.map((group, index) => {
              const Icon = skillIcons[group.group as keyof typeof skillIcons] ?? Monitor;
              const paddedIndex = String(index + 1).padStart(2, "0");
              const totalGroups = String(skills.length).padStart(2, "0");

              return (
                <article
                  key={group.group}
                  ref={(el) => {
                    cardRefs.current[index] = el;
                  }}
                  aria-label={`${group.group} skills`}
                  className="projects-exhibition-card skills-exhibition-card"
                >
                  <div className="projects-exhibition-card-inner skills-exhibition-card-inner">
                    <div className="skills-exhibition-card-top">
                      <span className="skills-exhibition-index">
                        {paddedIndex} / {totalGroups}
                      </span>
                      <span className="skills-exhibition-icon" aria-hidden="true">
                        <Icon size={16} />
                      </span>
                    </div>

                    <div className="skills-exhibition-card-head">
                      <div className="flex items-baseline justify-between gap-3">
                        <h3>{group.group}</h3>
                        <small>{group.items.length} tools</small>
                      </div>
                      <p>{group.focus}</p>
                    </div>

                    <ul className="skills-exhibition-chips">
                      {group.items.map((item) => (
                        <li key={item}>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
