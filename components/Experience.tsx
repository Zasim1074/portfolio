"use client";

import { useMobileEntrance } from "@/lib/hooks";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FileText, MapPin } from "lucide-react";
import { ExperienceHighlights } from "@/components/ExperienceHighlights";
import { experience, profile } from "@/lib/data";
import {
  Magnetic,
  Reveal,
  Stagger,
  StaggerItem,
  TextReveal,
} from "@/components/motion";

export function Experience() {
  const mobileEntrance = useMobileEntrance();
  const reduced = useReducedMotion();
  const [headingReady, setHeadingReady] = useState(false);
  useEffect(() => {
    if (!mobileEntrance) return;
    const update = () => {
      const button = document.querySelector('#about a[href*="linkedin"]');
      const height = window.visualViewport?.height ?? window.innerHeight;
      if (button) setHeadingReady(button.getBoundingClientRect().bottom <= height * 0.8);
      else setHeadingReady(true);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, [mobileEntrance]);
  const slide = (direction: number) => ({ initial: reduced ? false as const : { x: direction * 320, opacity: 0 }, whileInView: { x: 0, opacity: 1 }, viewport: { once: false, amount: mobileEntrance ? 0.05 : 0.15 }, transition: { duration: reduced ? 0 : mobileEntrance ? 0.35 : 0.65, ease: "easeOut" as const } });
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="section relative"
    >
      <div className="section-inner">
        <motion.div {...slide(1)} {...(mobileEntrance ? { whileInView: undefined, animate: reduced || headingReady ? { x: 0, opacity: 1 } : { x: 320, opacity: 0 } } : {})}>
        <Reveal>
          <h2 id="experience-title" className="reel-section-label">
            {"// EXPERIENCE"}
          </h2>
        </Reveal>
        <Reveal delay={0.05}>
          <p className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink-dark sm:text-4xl">
            <TextReveal text="Product engineering work with real business context." />
          </p>
        </Reveal>
        <Reveal delay={0.1} className="mt-6"><Magnetic><a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#292929] bg-[#141414] px-5 py-3 text-sm font-semibold text-ink-dark transition-colors hover:border-[#555555] hover:bg-[#202020]"><FileText size={16} aria-hidden="true" /> View Resume</a></Magnetic></Reveal>
        </motion.div>
        <div className="mt-9 space-y-5">
          {experience.map((job) => (
            <div key={job.company} className={job.company === profile.currentCompany ? "min-w-0 experience-pin-range" : "min-w-0"}>
            <div className={job.company === profile.currentCompany ? "experience-pin-group" : undefined}>
            <motion.article {...slide(-1)}
              className="relative rounded-2xl border border-[#292929] bg-[#141414] p-5 sm:p-8"
            >
              <div className="flex flex-col gap-3 border-b border-[#292929] pb-5 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-xl font-semibold text-ink-dark">
                    {job.role}
                  </p>
                  <p className="mt-1 text-sm font-medium text-cyan">
                    {job.company}
                  </p>
                </div>
                <div className="flex flex-col text-sm text-muted-dark sm:items-end">
                  <span>{job.period}</span>
                  <span className="mt-1 inline-flex items-center gap-1">
                    <MapPin size={14} />
                    {job.location}
                  </span>
                </div>
              </div>
              <Stagger as="ul" className="mt-5 space-y-4" delay={0.08}>
                {job.points.map((point) => (
                  <StaggerItem as="li" key={point.title} className="flex gap-3 text-sm leading-relaxed text-muted-dark sm:text-base">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan" />
                    <span><strong className="block text-ink-dark">{point.title}</strong><span className="mt-1 block">{point.detail}</span></span>
                  </StaggerItem>
                ))}
              </Stagger>
            </motion.article>
            {job.company === profile.currentCompany && <ExperienceHighlights />}
            </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
