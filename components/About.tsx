import Image from "next/image";
import { engineeringHighlights, about, profile } from "@/lib/data";
import {
  Reveal,
  SpotlightCard,
  Stagger,
  StaggerItem,
} from "@/components/motion";

function ImpactValue({ value }: { value: string }) {
  return (
    <span className="font-display text-4xl font-bold tracking-tight accent-text">
      {value}
    </span>
  );
}

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section relative">
      <div className="section-inner">
        <div className="reel-about-grid">
          <Reveal className="reel-about-portrait">
            <Image src={profile.profileImageUrl} alt="Jaseem Quraishi" width={360} height={360} />
            <div><span className="reel-status-dot" /> OPEN TO OPPORTUNITIES <span>INDIA / REMOTE</span></div>
          </Reveal>
          <div>
            <Reveal><h2 id="about-title" className="reel-section-label">{"// SYSTEM PROFILE"}</h2></Reveal>
            <Reveal delay={0.05}><p className="reel-about-title">Hello, I&apos;m<br />Jaseem Quraishi.</p></Reveal>
            <Reveal delay={0.1} className="mt-6 max-w-2xl space-y-4 text-base leading-relaxed text-muted-dark">
              {about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </Reveal>
          </div>
        </div>
        <Stagger
          className="mt-9 grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
          delay={0.08}
        >
          {engineeringHighlights.map((item) => (
            <StaggerItem key={item.label}>
              <SpotlightCard className="card h-full border-white/10 bg-surface-dark/80 shadow-none">
                <ImpactValue value={item.value} />
                <p className="mt-3 text-sm font-medium text-ink-dark">
                  {item.label}
                </p>
                <p className="mono-label mt-2 text-muted-dark">{item.detail}</p>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
