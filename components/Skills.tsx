"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { m as motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { Database, Monitor, Server, TestTube2, Wrench } from "lucide-react";
import { skills } from "@/lib/data";
import { Reveal, Stagger, StaggerItem, TiltCard } from "@/components/motion";

const skillIcons = {
  Frontend: Monitor,
  Backend: Server,
  Database,
  Testing: TestTube2,
  "Tools & Deployment": Wrench,
};

type SkillGroup = (typeof skills)[number];

const totalTools = skills.reduce((sum, group) => sum + group.items.length, 0);

function SkillGroupCard({
  group,
  index,
  isActive,
}: {
  group: SkillGroup;
  index: number;
  isActive: boolean;
}) {
  const Icon = skillIcons[group.group as keyof typeof skillIcons] ?? Monitor;
  const paddedIndex = String(index + 1).padStart(2, "0");
  const totalGroups = String(skills.length).padStart(2, "0");

  return (
    <article
      className="skill-stage-item"
      data-active={isActive ? "true" : "false"}
      aria-label={`${group.group} skills`}
    >
      <TiltCard className="h-full">
        <div className="skill-stage-card">
          <div className="skill-stage-card-top">
            <span className="skill-stage-index">
              {paddedIndex} / {totalGroups}
            </span>
            <span className="skill-stage-icon" aria-hidden="true">
              <Icon size={16} />
            </span>
          </div>

          <div className="skill-stage-header">
            <div className="flex items-baseline justify-between gap-3">
              <h3>{group.group}</h3>
              <small>{group.items.length} tools</small>
            </div>
            <p className="skill-stage-focus">{group.focus}</p>
          </div>

          <Stagger as="ul" className="skill-stage-chips" delay={0.035}>
            {group.items.map((item) => (
              <StaggerItem as="li" key={item}>
                <span className="skill-chip badge">{item}</span>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </TiltCard>
    </article>
  );
}

export function Skills() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const [layout, setLayout] = useState({ distance: 0, height: 0, top: 80 });
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  });
  const stageRotateX = useTransform(smoothProgress, [0, 0.18, 0.82, 1], [10, 0, 0, -6]);
  const stageY = useTransform(smoothProgress, [0, 0.18, 0.82, 1], [36, 0, 0, -24]);
  const stageScale = useTransform(smoothProgress, [0, 0.16, 0.84, 1], [0.96, 1, 1, 0.97]);
  const orbitRotate = useTransform(smoothProgress, [0, 1], [-16, 22]);

  useEffect(() => {
    const rail = railRef.current;
    const sticky = stickyRef.current;
    if (!rail || !sticky || reduced) return;

    const measure = () => {
      const height = sticky.offsetHeight;
      const distance = Math.max(0, rail.scrollWidth - rail.clientWidth);
      setLayout({
        distance,
        height,
        top: Math.max(76, (window.innerHeight - height) / 2),
      });
    };

    const observer = new ResizeObserver(measure);
    observer.observe(rail);
    observer.observe(sticky);
    window.addEventListener("resize", measure);
    measure();

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [reduced]);

  const syncRailMetrics = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    const distance = Math.max(0, rail.scrollWidth - rail.clientWidth);
    if (distance <= 0) {
      setProgress(0);
      setActiveIndex(0);
      return;
    }
    const ratio = Math.min(1, Math.max(0, rail.scrollLeft / distance));
    setProgress(ratio);
    setActiveIndex(Math.min(skills.length - 1, Math.round(ratio * (skills.length - 1))));
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const rail = railRef.current;
    if (!section || !rail || reduced || !layout.distance) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const nextLeft = Math.min(
        layout.distance,
        Math.max(0, layout.top - section.getBoundingClientRect().top),
      );
      if (Math.abs(rail.scrollLeft - nextLeft) > 0.5) {
        rail.scrollLeft = nextLeft;
      }
      syncRailMetrics();
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    update();

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [layout, reduced, syncRailMetrics]);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail || reduced) return;

    let frame = 0;
    const onRailScroll = () => {
      if (!frame) {
        frame = requestAnimationFrame(() => {
          frame = 0;
          syncRailMetrics();
        });
      }
    };

    rail.addEventListener("scroll", onRailScroll, { passive: true });
    return () => {
      rail.removeEventListener("scroll", onRailScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [reduced, syncRailMetrics]);

  const scrollToDomain = (index: number) => {
    const section = sectionRef.current;
    const rail = railRef.current;
    if (!rail) return;

    const targetRatio = index / Math.max(1, skills.length - 1);
    const targetLeft = targetRatio * layout.distance;

    if (!reduced && layout.distance > 0 && section) {
      const targetY =
        window.scrollY + (section.getBoundingClientRect().top - layout.top) + targetLeft;
      window.scrollTo({ top: targetY, behavior: "smooth" });
      return;
    }

    rail.scrollTo({ left: targetLeft, behavior: "smooth" });
  };

  return (
    <section id="skills" aria-labelledby="skills-title" className="section relative">
      <div className="section-inner">
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 id="skills-title" className="mono-label text-cyan">
              Technical Skills
            </h2>
            <span className="mono-label text-muted-dark">
              {String(skills.length).padStart(2, "0")} DOMAINS · {totalTools} TOOLS
            </span>
          </div>
        </Reveal>
        <Reveal delay={0.05} className="mt-3">
          <p className="font-display text-3xl font-semibold tracking-tight text-ink-dark sm:text-4xl">
            Tools across the full product stack.
          </p>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-dark">
            A practical toolkit for building interfaces, APIs, databases, tests, and production deployments.
          </p>
        </Reveal>

        {reduced ? (
          <div className="skills-grid-reduced mt-8">
            {skills.map((group, index) => (
              <SkillGroupCard
                key={group.group}
                group={group}
                index={index}
                isActive={false}
              />
            ))}
          </div>
        ) : (
          <div
            ref={sectionRef}
            className="skills-rail-section"
            style={
              layout.distance && layout.height
                ? { height: layout.height + layout.distance }
                : undefined
            }
          >
            <div
              ref={stickyRef}
              className="skills-rail-sticky"
              style={{ top: layout.top }}
            >
              <div className="skills-stage-shell">
                <motion.div
                  aria-hidden="true"
                  className="skills-stage-orbit"
                  style={{ rotate: orbitRotate }}
                />

                <div className="skills-stage-hud">
                  <div className="skills-domain-tabs" role="group" aria-label="Skill domains">
                    {skills.map((group, index) => (
                      <button
                        key={group.group}
                        type="button"
                        onClick={() => scrollToDomain(index)}
                        aria-pressed={activeIndex === index}
                        className="skills-domain-tab"
                      >
                        <span>{String(index + 1).padStart(2, "0")}</span>
                        {group.group}
                      </button>
                    ))}
                  </div>
                  <div className="skills-progress-meta">
                    <span>
                      {String(activeIndex + 1).padStart(2, "0")} /{" "}
                      {String(skills.length).padStart(2, "0")}
                    </span>
                    <div className="skills-progress-track" aria-hidden="true">
                      <span
                        className="skills-progress-fill"
                        style={{ transform: `scaleX(${Math.max(0.08, progress)})` }}
                      />
                    </div>
                  </div>
                </div>

                <motion.div
                  className="skills-stage-perspective"
                  style={{
                    rotateX: stageRotateX,
                    y: stageY,
                    scale: stageScale,
                  }}
                >
                  <div
                    ref={railRef}
                    className="skills-rail"
                    tabIndex={0}
                    role="region"
                    aria-label="Technical skills across domains. Scroll to explore."
                  >
                    {skills.map((group, index) => (
                      <SkillGroupCard
                        key={group.group}
                        group={group}
                        index={index}
                        isActive={activeIndex === index}
                      />
                    ))}
                  </div>
                </motion.div>

                <div className="skills-stage-foot" aria-hidden="true">
                  <span>SCROLL OR SELECT DOMAIN</span>
                  <span>FULL STACK ARCHITECTURE</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
