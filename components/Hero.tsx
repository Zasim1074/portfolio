"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { HeroVisual } from "@/components/HeroVisual";
import { profile } from "@/lib/data";

const chapters = [
  { title: <>CREATIVE<br />DEVELOPER</>, eyebrow: "TURNING IDEAS INTO REALITY", description: "Building thoughtful, responsive web applications for real people and real problems." },
  { title: <>FULL STACK<br />ENGINEER</>, eyebrow: "FROM INTERFACE TO DATABASE", description: "Creating useful products with React, Next.js, Python, FastAPI and PostgreSQL." },
  { title: <>PRACTICAL<br />SYSTEMS</>, eyebrow: "BUILT FOR THE REAL WORLD", description: "From operational dashboards to backend APIs and AI-assisted workflows." },
];

function Chapter({ index, reduced = false }: { index: number; reduced?: boolean }) {
  return <motion.div className="reel-chapter" initial={reduced ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={reduced ? undefined : { opacity: 0, y: -10 }} transition={{ duration: reduced ? 0 : 0.18 }}>
    <div className="reel-hero-left"><p>HI, I&apos;M <span>JASEEM</span></p><h1>{chapters[index].title}</h1></div>
    <div className="reel-hero-right"><p>{"// "}{chapters[index].eyebrow}</p><span>{chapters[index].description}</span></div>
  </motion.div>;
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [chapter, setChapter] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (value) => {
    setChapter(Math.min(chapters.length - 1, Math.floor(value * chapters.length)));
  });
  return <section id="home" ref={ref} className={`reel-hero-wrap ${reduce ? "reel-reduced" : ""}`}>
    <div className="reel-hero-sticky">
      <HeroVisual />
      <div className="reel-portrait"><Image src={profile.profileImageUrl} alt="Jaseem Quraishi" fill sizes="(max-width: 700px) 75vw, 40vw" priority className="object-contain" /></div>
      <div className="reel-hero-content">
        <AnimatePresence mode="wait" initial={false}>
          <Chapter key={reduce ? 1 : chapter} index={reduce ? 1 : chapter} reduced={Boolean(reduce)} />
        </AnimatePresence>
        <p className="reel-scroll">↓ SCROLL TO EXPLORE</p>
        <div className="reel-actions"><a href="#projects">View My Work</a><a href="#contact">Contact Me</a></div>
      </div>
    </div>
  </section>;
}
