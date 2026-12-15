"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { engineeringHighlights } from "@/lib/data";

const entrances = [
  { x: -90, y: 0, scale: 1 },
  { x: 90, y: 0, scale: 1 },
  { x: 0, y: 80, scale: 1 },
  { x: 0, y: -80, scale: 1 },
  { x: 0, y: 0, scale: 0.8 },
  { x: 0, y: 0, scale: 1.15 },
];

export function ExperienceHighlights() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [layout, setLayout] = useState({ top: 80, height: 0, step: 0 });
  const reduced = useReducedMotion();

  useEffect(() => {
    const card = cardRef.current;
    if (!card || reduced) return;
    const measure = () => {
      const height = card.offsetHeight;
      setLayout({ height, top: Math.max(80, (window.innerHeight - height) / 2), step: Math.max(300, window.innerHeight * 0.65) });
    };
    const observer = new ResizeObserver(measure);
    observer.observe(card);
    window.addEventListener("resize", measure);
    measure();
    return () => { observer.disconnect(); window.removeEventListener("resize", measure); };
  }, [reduced]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reduced || !layout.step) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const progress = Math.max(0, layout.top - section.getBoundingClientRect().top);
      setIndex(Math.min(engineeringHighlights.length - 1, Math.floor(progress / layout.step)));
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => { window.removeEventListener("scroll", onScroll); if (frame) cancelAnimationFrame(frame); };
  }, [layout, reduced]);

  return <section className="experience-highlights" aria-labelledby="highlights-title">
    <h3 id="highlights-title" className="mono-label text-muted-dark">FloorWalk impact highlights</h3>
    <ul className="sr-only">{engineeringHighlights.map((item) => <li key={item.label}>{item.value} {item.label}. {item.detail}.</li>)}</ul>
    {reduced ? <><div className="experience-highlight-image experience-highlight-image-reduced" aria-hidden="true"><Image src="/working-views/0.png" alt="" fill sizes="(max-width: 700px) 85vw, 40vw" className="object-cover" /></div><div className="experience-highlights-grid" aria-hidden="true">{engineeringHighlights.map((item) => <div className="experience-highlight-card" key={item.label}><strong>{item.value}</strong><p>{item.label}</p><span>{item.detail}</span></div>)}</div></> : <div ref={sectionRef} className="experience-highlights-track" style={layout.height && layout.step ? { height: layout.height + layout.step * engineeringHighlights.length } : undefined} aria-hidden="true">
      <div className="experience-highlight-sticky" style={{ top: layout.top }} ref={cardRef}>
        <div className="experience-highlight-content"><AnimatePresence mode="wait" initial={false}>
          <motion.div key={index} className="experience-highlight-card" initial={{ ...entrances[index], opacity: 0 }} animate={{ x: 0, y: 0, scale: 1, opacity: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.28, ease: "easeOut" }}>
            <span className="experience-highlight-number">0{index + 1} / 0{engineeringHighlights.length}</span>
            <strong>{engineeringHighlights[index].value}</strong><p>{engineeringHighlights[index].label}</p><span>{engineeringHighlights[index].detail}</span>
          </motion.div>
        </AnimatePresence></div>
        <div className="experience-highlight-image"><Image src="/working-views/0.png" alt="" fill sizes="(max-width: 700px) 85vw, 40vw" className="object-cover" /><motion.div key={index} className="experience-view experience-typing" initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 0, 1, 0] }} transition={{ duration: 0.9 }}><Image src="/working-views/typing.png" alt="" fill sizes="(max-width: 700px) 85vw, 40vw" className="object-cover" /></motion.div></div>
      </div>
    </div>}
  </section>;
}
