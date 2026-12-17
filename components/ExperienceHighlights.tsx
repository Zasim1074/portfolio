"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { engineeringHighlights } from "@/lib/data";

export function ExperienceHighlights() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const counterRef = useRef<HTMLSpanElement>(null);
  const hoveredIndex = useRef<number | null>(null);
  const showCounter = (index: number) => {
    hoveredIndex.current = index;
    if (counterRef.current) counterRef.current.textContent = `${String(index + 1).padStart(2, "0")} / ${String(engineeringHighlights.length + 1).padStart(2, "0")}`;
  };

  const [reducedMotion, setReducedMotion] = useState(false);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const small = window.matchMedia("(max-width: 767px), (max-height: 540px)");
    const update = () => { setReducedMotion(mq.matches); setCompact(small.matches); };
    update();
    mq.addEventListener("change", update);
    small.addEventListener("change", update);
    return () => { mq.removeEventListener("change", update); small.removeEventListener("change", update); };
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

        if (distFromCenter < closestDist) {
          closestDist = distFromCenter;
          closestHighlightIndex = index;
        }


      });

      if (counterRef.current && hoveredIndex.current === null) {
        const label = `${String(closestHighlightIndex + 1).padStart(2, "0")} / ${String(engineeringHighlights.length + 1).padStart(2, "0")}`;
        if (counterRef.current.textContent !== label) counterRef.current.textContent = label;
      }
    },
    [getTravelDistance],
  );

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;
    const update = () => applyCylindricalTransforms(viewport.scrollLeft / Math.max(1, getTravelDistance()));
    const wheel = (event: WheelEvent) => {
      if (window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
      if (event.ctrlKey || Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;
      const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? viewport.clientWidth : 1);
      const next = Math.max(0, Math.min(getTravelDistance(), viewport.scrollLeft + delta));
      if (Math.abs(next - viewport.scrollLeft) < 1) return;
      event.preventDefault();
      viewport.scrollLeft = next;
    };
    viewport.addEventListener("wheel", wheel, { passive: false });
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(update) : null;
    observer?.observe(viewport);
    observer?.observe(track);
    update();
    return () => {
      observer?.disconnect();
      viewport.removeEventListener("wheel", wheel);

    };
  }, [applyCylindricalTransforms, getTravelDistance]);

  useEffect(() => {
    const viewport = viewportRef.current;
    const section = viewport?.closest<HTMLElement>(".experience-highlights");
    const sticky = section?.querySelector<HTMLElement>(".experience-mobile-sticky");
    if (!viewport || !section || !sticky) return;
    const job = section.parentElement?.querySelector<HTMLElement>("article");
    const mq = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let frame = 0;
    let previous = -1;
    const update = () => {
      frame = 0;
      if (!mq.matches) { previous = -1; section.style.removeProperty("--experience-travel"); sticky.style.removeProperty("transform"); job?.style.removeProperty("translate"); return; }
      const travel = getTravelDistance();
      if (section.style.getPropertyValue("--experience-travel") !== travel + "px") section.style.setProperty("--experience-travel", travel + "px");
      const height = sticky.offsetHeight;
      const top = (window.visualViewport?.height ?? window.innerHeight) - height - 16;
      const progress = Math.max(0, Math.min(travel, top - section.getBoundingClientRect().top));
      if (progress === previous) return;
      previous = progress;
      sticky.style.transform = "translateY(" + progress + "px)";
      if (job) job.style.translate = "0 " + progress + "px";
      viewport.scrollLeft = progress;
      applyCylindricalTransforms(progress / Math.max(1, travel));
    };
    const observer = new ResizeObserver(update);
    observer.observe(viewport);
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", update);
    mq.addEventListener("change", update);
    update();
    return () => { observer.disconnect(); window.removeEventListener("scroll", schedule); if (frame) cancelAnimationFrame(frame); window.removeEventListener("resize", update); mq.removeEventListener("change", update); section.style.removeProperty("--experience-travel"); job?.style.removeProperty("translate"); sticky.style.removeProperty("transform"); };
  }, [getTravelDistance, applyCylindricalTransforms]);

  return (
    <section className="experience-highlights" aria-labelledby="highlights-title">
          <div className="experience-mobile-sticky">
          <div className="experience-row-header">
            <h3 id="highlights-title" className="mono-label text-muted-dark">
              FloorWalk impact highlights
            </h3>
            <span ref={counterRef} className="experience-row-counter">
              01 / {String(engineeringHighlights.length + 1).padStart(2, "0")}
            </span>
          </div>

          <div
            ref={viewportRef}
            className={`experience-row-viewport ${(reducedMotion || compact) ? "experience-row-viewport-reduced" : ""}`}
            onScroll={(event) => {
              const el = event.currentTarget;
              applyCylindricalTransforms(el.scrollLeft / Math.max(1, getTravelDistance()));
            }}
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
                  onPointerEnter={() => showCounter(idx)}
                  onPointerLeave={() => { hoveredIndex.current = null; }}
                  className="experience-row-card"
                >
                  <div className="experience-row-card-inner">
                    <span className="experience-highlight-number experience-card-index">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    {item.value === "2 · 4 · 2 · 1" ? (
                      <div className="experience-delivery-grid">
                        {[[2, "Static websites"], [4, "Dynamic portals"], [2, "Mobile applications"], [1, "CRM"]].map(([count, label]) => (
                          <div key={label}><strong>{count}</strong><span>{label}</span></div>
                        ))}
                      </div>
                    ) : <strong>{item.value}</strong>}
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
                onPointerEnter={() => showCounter(engineeringHighlights.length)}
                onPointerLeave={() => { hoveredIndex.current = null; }}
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
                </div>
              </article>
            </div>
          </div>
          </div>
    </section>
  );
}
