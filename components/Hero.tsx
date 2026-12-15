"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { profile } from "@/lib/data";
import { HeroVisual } from "@/components/HeroVisual";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  return <section id="home" ref={ref} className="studio-hero">
    <div className="studio-hero-sticky">
      <HeroVisual />
      <div className="studio-orbit" aria-hidden="true" />
      <div className="studio-meta"><span>PORTFOLIO / 2026</span><span>AVAILABLE FOR OPPORTUNITIES <i /></span></div>
      <div className="studio-name" aria-hidden="true">JASEEM<br /><span>QURAISHI</span></div>
      <motion.div className="studio-portrait" style={reduced ? undefined : { y: portraitY, scale: portraitScale }}>
        <Image src={profile.profileImageUrl} alt="AI-generated professional portrait of Jaseem Quraishi" fill priority sizes="(max-width: 700px) 100vw, 55vw" className="object-contain object-bottom" />
      </motion.div>
      <div className="studio-hero-copy"><p className="studio-eyebrow">FULL STACK DEVELOPER / INDIA</p><h1>Building digital<br /><em>experiences</em> that work.</h1><p>Thoughtful interfaces, useful products and the systems behind them.</p><div className="studio-hero-actions"><a href="#projects">Explore my work <ArrowUpRight size={17} aria-hidden="true" /></a><a href="#contact">Let’s talk <ArrowUpRight size={17} aria-hidden="true" /></a></div></div>
      <div className="studio-bottom"><span>SCROLL TO EXPLORE <ArrowDownRight size={15} aria-hidden="true" /></span><span>DESIGN / DEVELOPMENT / SYSTEMS</span></div>
    </div>
  </section>;
}
