"use client";

import { useMobileEntrance } from "@/lib/hooks";

import { motion } from "framer-motion";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Github } from "lucide-react";
import { profile } from "@/lib/data";
import { featuredWork } from "@/lib/work";

const ProjectsCylindricalCanvas = dynamic(
  () => import("@/components/ProjectsCylindricalCanvas").then((mod) => mod.ProjectsCylindricalCanvas),
  { ssr: false },
);

export function ProjectsGallery3D() {
  const mobileEntrance = useMobileEntrance();
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const progressRef = useRef(0);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);

  const [reducedMotion, setReducedMotion] = useState(false);
  const [activeCard, setActiveCard] = useState(0);
  const hoveredCard = useRef<number | null>(null);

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

      let closestDist = Infinity;
      let closestIndex = 0;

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
      if (hoveredCard.current === null) setActiveCard(closestIndex);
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

  const stepToProject = (direction: -1 | 1) => {
    if (reducedMotion) {
      const viewport = viewportRef.current;
      if (!viewport) return;
      viewport.scrollBy({ left: direction * viewport.clientWidth * 0.6, behavior: "auto" });
      return;
    }

    const st = scrollTriggerRef.current;
    if (!st) return;
    const currentIdx = Math.round(progressRef.current * (featuredWork.length - 1));
    const targetIdx = Math.max(0, Math.min(featuredWork.length - 1, currentIdx + direction));
    const targetProgress = featuredWork.length > 1 ? targetIdx / (featuredWork.length - 1) : 0;
    const targetScrollY = st.start + targetProgress * (st.end - st.start);
    window.scrollTo({ top: targetScrollY, behavior: "smooth" });
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      stepToProject(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      stepToProject(-1);
    }
  };

  return (
    <div className="projects-exhibition-outer">
      <section
        id="projects"
        ref={sectionRef}
        aria-labelledby="projects-title"
        className="projects-exhibition"
      >
        {!reducedMotion && (
          <ProjectsCylindricalCanvas progressRef={progressRef} projectCount={featuredWork.length} />
        )}

        {/* Stationary top-left exhibition header */}
        <motion.header className="projects-exhibition-header" initial={reducedMotion ? false : { x: -320, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} viewport={{ once: false, amount: mobileEntrance ? 0.05 : 0.15 }} transition={{ duration: reducedMotion ? 0 : mobileEntrance ? 0.35 : 0.65, ease: "easeOut" }}>
          <span className="reel-section-label">{"// SELECTED WORK"}</span>
          <h2 id="projects-title">Projects.</h2>
          <div className="projects-action-row mt-5 flex flex-wrap items-center gap-5">
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#292929] bg-[#141414] px-5 py-3 text-sm font-semibold text-ink-dark transition-colors hover:border-[#555555] hover:bg-[#202020]"
            >
              <Github size={16} aria-hidden="true" /> GitHub
            </a>
            <Link
              href="/work"
              className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-ink-dark underline underline-offset-4"
            >
              Explore more work <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          <span className="projects-exhibition-counter projects-hover-counter">{String(activeCard + 1).padStart(2, "0")} / {String(featuredWork.length).padStart(2, "0")}</span>
          </div>
        </motion.header>

        {/* Horizontally scrolling 3D cylindrical track */}
        <div
          ref={viewportRef}
          className={`projects-exhibition-viewport ${reducedMotion ? "projects-exhibition-viewport-reduced" : ""}`}
          tabIndex={0}
          role="region"
          aria-label="Selected projects 3D gallery. Scroll vertically or use left and right arrow keys to browse."
          onKeyDown={handleKeyDown}
        >
          <div ref={trackRef} className="projects-exhibition-track">
            {featuredWork.map((project, index) => {
              const illustrated = project.image.includes("-art.png");
              return (
                <article
                  key={project.number}
                  ref={(el) => {
                    cardRefs.current[index] = el;
                  }}
                  className="projects-exhibition-card"
                  onPointerEnter={() => { hoveredCard.current = index; setActiveCard(index); }}
                  onPointerLeave={() => { hoveredCard.current = null; }}
                >
                  <div className="projects-exhibition-card-inner">
                    <div className="projects-exhibition-card-media">
                      <Image
                        src={project.image}
                        alt={`${project.title} ${illustrated ? "illustrated project concept" : "project preview"}`}
                        fill
                        sizes="(max-width: 640px) 78vw, (max-width: 1024px) 44vw, 32vw"
                        className="object-cover object-top"
                      />
                      {illustrated && <span className="work-image-label">AI-GENERATED VISUAL</span>}
                    </div>

                    <div className="projects-exhibition-card-desc">
                      <div>
                        <p>{project.description}</p>
                      </div>
                    </div>

                    <div className="projects-exhibition-card-footer">
                      <h3>{project.title}</h3>
                      <div className="projects-exhibition-card-links">
                        {project.live && (
                          <a
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open live site for ${project.title}`}
                            title="Live site"
                          >
                            <ArrowUpRight size={16} aria-hidden="true" />
                          </a>
                        )}
                        {project.repo && (
                          <a
                            href={project.repo}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`View GitHub repository for ${project.title}`}
                            title="GitHub source"
                          >
                            <Github size={15} aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
            <div className="projects-view-all">
              <Link href="/work" className="projects-exhibition-btn">See all projects <ArrowUpRight size={16} aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
