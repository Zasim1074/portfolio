"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { featuredWork } from "@/lib/work";
import { ProjectTile } from "@/components/ProjectTile";

export function ProjectRail() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const [layout, setLayout] = useState({ distance: 0, height: 0, top: 80 });
  const reduced = useReducedMotion();

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const measure = () => {
      const height = rail.offsetHeight + 20;
      setLayout({ distance: Math.max(0, rail.scrollWidth - rail.clientWidth), height, top: Math.max(80, (window.innerHeight - height) / 2) });
    };
    const observer = new ResizeObserver(measure);
    observer.observe(rail);
    window.addEventListener("resize", measure);
    measure();
    return () => { observer.disconnect(); window.removeEventListener("resize", measure); };
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const rail = railRef.current;
    if (!section || !rail || reduced || !layout.distance) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      rail.scrollLeft = Math.min(layout.distance, Math.max(0, layout.top - section.getBoundingClientRect().top));
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => { window.removeEventListener("scroll", onScroll); if (frame) cancelAnimationFrame(frame); };
  }, [layout, reduced]);

  return <div ref={sectionRef} className={`project-rail-section ${reduced ? "project-rail-reduced" : ""}`} style={!reduced && layout.distance ? { height: layout.height + layout.distance } : undefined}>
    <div className="project-rail-sticky" style={!reduced ? { top: layout.top } : undefined}>
      <div ref={railRef} className="project-rail" tabIndex={0} role="region" aria-label="Selected projects, scroll horizontally to view more">
        {featuredWork.map((project) => <ProjectTile key={project.number} title={project.title} category={project.category} image={project.image} description={project.description} repo={project.repo} live={project.live} />)}
      </div>
    </div>
  </div>;
}
