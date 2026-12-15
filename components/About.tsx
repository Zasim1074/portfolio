import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Linkedin } from "lucide-react";
import { about, profile } from "@/lib/data";
import { Reveal } from "@/components/motion";

export function About({ showMoreLink = true }: { showMoreLink?: boolean }) {
  return (
    <section id="about" aria-labelledby="about-title" className="section relative">
      <div className="section-inner">
        <div className="reel-about-grid">
          <Reveal className="reel-about-portrait">
            <div className="reel-about-image"><Image src={profile.profileImageUrl} alt="Jaseem Quraishi" width={360} height={360} /></div>
            <div><span className="reel-status-dot" /> OPEN TO OPPORTUNITIES <span>INDIA / REMOTE</span></div>
          </Reveal>
          <div>
            <Reveal><h2 id="about-title" className="reel-section-label">{"// SYSTEM PROFILE"}</h2></Reveal>
            <Reveal delay={0.05}><p className="reel-about-title">Hello, I&apos;m<br />Jaseem Quraishi.</p></Reveal>
            <Reveal delay={0.1} className="mt-6 max-w-2xl space-y-4 text-base leading-relaxed text-muted-dark">
              {about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </Reveal>
            <Reveal delay={0.15} className="mt-6 flex flex-wrap items-center gap-5"><a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-ink-dark transition-colors hover:border-cyan/50 hover:text-cyan"><Linkedin size={16} aria-hidden="true" /> LinkedIn</a>{showMoreLink && <Link href="/about" className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-ink-dark underline underline-offset-4">More about me <ArrowUpRight size={15} aria-hidden="true" /></Link>}</Reveal>
          </div>
        </div>

      </div>
    </section>
  );
}
