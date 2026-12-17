"use client";

import { useMobileEntrance } from "@/lib/hooks";

import { motion, useReducedMotion } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { FileText, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { profile } from "@/lib/data";
import { ContactForm } from "@/components/ContactForm";
import { Reveal, SpotlightCard, TextReveal } from "@/components/motion";

export function Contact() {
  const mobileEntrance = useMobileEntrance();
  const reduced = useReducedMotion();
  const formTrigger = useRef<HTMLDivElement>(null);
  const [formReady, setFormReady] = useState(false);
  useEffect(() => {
    if (!mobileEntrance) return;
    const update = () => {
      const marker = formTrigger.current;
      if (marker) setFormReady(marker.getBoundingClientRect().top <= (window.visualViewport?.height ?? window.innerHeight) * 0.8);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, [mobileEntrance]);
  const slide = (direction: number) => ({ initial: reduced ? false as const : { x: direction * 320, opacity: 0 }, whileInView: { x: 0, opacity: 1 }, viewport: { once: false, amount: mobileEntrance ? 0.05 : 0.15 }, transition: { duration: reduced ? 0 : mobileEntrance ? 0.35 : 0.65, ease: "easeOut" as const } });
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="section relative"
    >
      <div className="section-inner">
        <div className="contact-grid">
          <motion.div className="contact-copy" {...slide(-1)}>
            <Reveal>
              <h2 id="contact-title" className="reel-section-label">
                {"// CONTACT"}
              </h2>
            </Reveal>
            <Reveal delay={0.05} className="mt-5">
              <p className="font-display text-4xl font-semibold tracking-tight text-ink-dark sm:text-5xl">
                <TextReveal text="Let's build something useful." />
              </p>
            </Reveal>
            <Reveal delay={0.1} className="mt-4">
              <p className="max-w-xl text-base leading-relaxed text-muted-dark sm:text-lg">
                I&apos;m open to full stack and product engineering roles in India or
                remote. If you&apos;re building a product and need someone who can
                contribute across the stack, I&apos;d love to hear from you.
              </p>
            </Reveal>

            <Reveal delay={0.14} className="mt-7">
              <SpotlightCard className="contact-info-card rounded-3xl">
                <div className="contact-status-row">
                  <span className="contact-status-pill">
                    <i aria-hidden="true" />
                    AVAILABLE FOR OPPORTUNITIES
                  </span>
                  <span className="contact-location">
                    <MapPin size={13} aria-hidden="true" />
                    {profile.location} · {profile.relocation}
                  </span>
                </div>

                <div className="contact-links-row">
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-link-pill"
                  >
                    <Linkedin size={15} aria-hidden="true" />
                    LinkedIn
                  </a>
                  <a
                    href={`mailto:${profile.email}`}
                    className="contact-link-pill"
                  >
                    <Mail size={15} aria-hidden="true" />
                    Gmail
                  </a>
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-link-pill"
                  >
                    <Github size={15} aria-hidden="true" />
                    GitHub
                  </a>
                  <a
                    href={profile.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-link-pill"
                  >
                    <FileText size={15} aria-hidden="true" />
                    Resume
                  </a>
                </div>
              </SpotlightCard>
            </Reveal>
            <div ref={formTrigger} aria-hidden="true" className="h-px" />
          </motion.div>

          <motion.div className="min-w-0" {...(mobileEntrance ? { initial: reduced ? false : { x: 80, opacity: 0 }, animate: reduced || formReady ? { x: 0, opacity: 1 } : { x: 80, opacity: 0 }, transition: { duration: reduced ? 0 : 0.35, ease: "easeOut" as const } } : slide(1))}>
            <SpotlightCard className="rounded-3xl">
              <div id="contact-form" className="contact-form-shell border-beam scroll-mt-24">
                <ContactForm />
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
