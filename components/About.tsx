import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Linkedin } from "lucide-react";
import { about, profile } from "@/lib/data";
import { Magnetic, Reveal, ScrollParallax, TextReveal } from "@/components/motion";

export function About({ showMoreLink = true }: { showMoreLink?: boolean }) {
  return (
    <section id="about" aria-labelledby="about-title" className="section relative">
      <div className="section-inner">
        <div className="reel-about-grid">
          <ScrollParallax offset={22}>
            <Reveal className="reel-about-portrait border-beam">
              <div className="reel-about-image"><Image src={profile.profileImageUrl} alt="Jaseem Quraishi" width={360} height={360} /></div>
              <div><span className="reel-status-dot" /> OPEN TO OPPORTUNITIES <span>INDIA / REMOTE</span></div>
            </Reveal>
          </ScrollParallax>
          <div>
            <Reveal><h2 id="about-title" className="reel-section-label">{"// SYSTEM PROFILE"}</h2></Reveal>
            <Reveal delay={0.05}><p className="reel-about-title"><TextReveal text="Hello, I'm" by="line" /><br /><TextReveal text="Jaseem Quraishi." by="line" delay={0.08} /></p></Reveal>
            <Reveal delay={0.1} className="mt-6 max-w-2xl space-y-4 text-base leading-relaxed text-muted-dark">
              {about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </Reveal>
            <Reveal delay={0.15} className="mt-6 flex flex-wrap items-center gap-5"><Magnetic><a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#292929] bg-[#141414] px-5 py-3 text-sm font-semibold text-ink-dark transition-colors hover:border-[#555555] hover:bg-[#202020]"><Linkedin size={16} aria-hidden="true" /> LinkedIn</a></Magnetic>{showMoreLink && <Link href="/about" className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-ink-dark underline underline-offset-4">More about me <ArrowUpRight size={15} aria-hidden="true" /></Link>}</Reveal>
          </div>
        </div>

      </div>
    </section>
  );
}
