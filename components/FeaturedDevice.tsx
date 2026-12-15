"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import { featuredWork, work } from "@/lib/work";

function ProjectShowcase({ project, position }: { project: (typeof work)[number]; position: number }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [15, 0, -8]);
  const rotateY = useTransform(scrollYProgress, [0, 0.5, 1], [-12, -3, 6]);
  const y = useTransform(scrollYProgress, [0, 1], [45, -45]);
  const illustrated = project.image.includes("-art.png");

  return <article ref={ref} className="featured-work">
    <div className="featured-copy">
      <span className="featured-kicker">{project.number} / {project.category}</span>
      <h3>{project.title === "Build IT" ? <>Ideas made<br /><em>tangible.</em></> : project.title}</h3>
      <p>{project.description}</p>
      <div className="featured-links">
        {project.live && <a href={project.live} target="_blank" rel="noopener noreferrer">Explore {project.title} <ArrowUpRight size={16} aria-hidden="true" /></a>}
        <a href={project.repo} target="_blank" rel="noopener noreferrer"><Github size={16} aria-hidden="true" /> Source <span className="sr-only">for {project.title}</span></a>
      </div>
    </div>
    <div className="device-stage" aria-label={`${project.title} project preview`}>
      <motion.div className="device-perspective" style={reduced ? undefined : { rotateX, rotateY, y }}>
        <div className="device-screen">
          <div className="device-bar" aria-hidden="true"><span /><span /><span /><i>{project.title} / {project.category}</i></div>
          <div className="device-image"><Image src={project.image} alt={`${project.title} ${illustrated ? "illustrated project concept" : "project preview"}`} fill sizes="(max-width: 700px) 90vw, 55vw" className="object-cover object-top" />{illustrated && <span className="work-image-label">AI-GENERATED VISUAL</span>}</div>
        </div>
        <div className="device-base" />
      </motion.div>
      <span className="device-caption">{position} / {featuredWork.length}</span>
    </div>
  </article>;
}

export function FeaturedDevice() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const [layout, setLayout] = useState({ distance: 0, height: 0, top: 80 });
  const reduced = useReducedMotion();

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const measure = () => {
      const height = rail.offsetHeight;
      setLayout({ distance: Math.max(0, rail.scrollWidth - rail.clientWidth), height, top: Math.max(64, (window.innerHeight - height) / 2) });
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

  return <div ref={sectionRef} className={`featured-rail-section ${reduced ? "featured-rail-reduced" : ""}`} style={!reduced && layout.distance ? { height: layout.height + layout.distance } : undefined}>
    <div className="featured-rail-sticky" style={!reduced ? { top: layout.top } : undefined}>
      <div ref={railRef} className="featured-rail" tabIndex={0} role="region" aria-label="Selected projects. Scroll horizontally to view all projects.">
        {featuredWork.map((project, index) => <ProjectShowcase key={project.number} project={project} position={index + 1} />)}

      </div>
    </div>
  </div>;
}
