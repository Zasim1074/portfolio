"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { engineeringHighlights } from "@/lib/data";

export function ExperienceHighlights() {
  const stageRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const counterRef = useRef<HTMLSpanElement>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const progressRef = useRef(0);

  const [reducedMotion, setReducedMotion] = useState(false);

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

      let closestHighlightIndex = 0;
      let closestDist = Infinity;

      cardRefs.current.forEach((card, index) => {
        if (!card) return;
        const cardLeft = card.offsetLeft;
        const cardWidth = card.offsetWidth || 1;
        const cardCenter = cardLeft + cardWidth / 2 + trackX;
        const distFromCenter = Math.abs(cardCenter - viewportCenter);

        if (index < engineeringHighlights.length && distFromCenter < closestDist) {
          closestDist = distFromCenter;
          closestHighlightIndex = index;
        }

        if (reducedMotion) {
          card.style.transform = "";
          return;
        }

        const norm = Math.max(-1.4, Math.min(1.4, (cardCenter - viewportCenter) / (viewportWidth * 0.55)));
        const rotateY = -norm * 9;
        const translateZ = -(norm * norm) * 40;
        const translateY = 12 - norm * norm * 22;
        card.style.transform = `translate3d(0, ${translateY.toFixed(2)}px, ${translateZ.toFixed(2)}px) rotateY(${rotateY.toFixed(2)}deg)`;
      });

      if (counterRef.current) {
        counterRef.current.textContent = `${String(closestHighlightIndex + 1).padStart(2, "0")} / ${String(engineeringHighlights.length).padStart(2, "0")}`;
      }
    },
    [getTravelDistance, reducedMotion],
  );

  useEffect(() => {
    const stage = stageRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!stage || !viewport || !track) return;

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
          trigger: stage,
          pin: true,
          scrub: 0.45,
          start: "center center",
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
    }, stageRef);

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
  }, [applyCylindricalTransforms, getTravelDistance, reducedMotion]);

  return (
    <section className="experience-highlights" aria-labelledby="highlights-title">
      <div className="experience-row-outer">
        <div ref={stageRef} className="experience-row-stage">
          <div className="experience-row-header">
            <h3 id="highlights-title" className="mono-label text-muted-dark">
              FloorWalk impact highlights
            </h3>
            <span ref={counterRef} className="experience-row-counter">
              01 / {String(engineeringHighlights.length).padStart(2, "0")}
            </span>
          </div>

          <div
            ref={viewportRef}
            className={`experience-row-viewport ${reducedMotion ? "experience-row-viewport-reduced" : ""}`}
            tabIndex={0}
            role="region"
            aria-label="FloorWalk impact highlights horizontal gallery"
          >
            <div ref={trackRef} className="experience-row-track">
              {/* Metric highlight cards */}
              {engineeringHighlights.map((item, idx) => (
                <article
                  key={item.label}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  className="experience-row-card"
                >
                  <div className="experience-row-card-inner">
                    <span className="experience-highlight-number">
                      {String(idx + 1).padStart(2, "0")} / {String(engineeringHighlights.length).padStart(2, "0")}
                    </span>
                    <strong>{item.value}</strong>
                    <p>{item.label}</p>
                    <div className="experience-row-card-detail">
                      <div>
                        <span>{item.detail}</span>
                      </div>
                    </div>
                  </div>
                </article>
              ))}

              {/* Working view portrait card */}
              <article
                ref={(el) => {
                  cardRefs.current[engineeringHighlights.length] = el;
                }}
                className="experience-row-card experience-row-card-image"
              >
                <div className="experience-row-card-inner">
                  <div className="experience-row-media">
                    <Image
                      src="/working-views/0.png"
                      alt="Jaseem Quraishi working at his laptop"
                      fill
                      sizes="(max-width: 640px) 76vw, (max-width: 1024px) 44vw, 340px"
                      className="object-cover"
                    />
                  </div>
                  <div className="experience-row-card-caption">
                    <span className="experience-highlight-number">FLOORWALK</span>
                    <p>Product Engineering</p>
                    <span className="experience-row-caption-detail">
                      Building web, mobile, and AI-assisted CRM workflows.
                    </span>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
