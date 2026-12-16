import { FileText, MapPin } from "lucide-react";
import { ExperienceHighlights } from "@/components/ExperienceHighlights";
import { experience, profile } from "@/lib/data";
import {
  Magnetic,
  Reveal,
  Stagger,
  StaggerItem,
  TextReveal,
  TimelineLine,
} from "@/components/motion";

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="section relative"
    >
      <div className="section-inner">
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
        <TimelineLine className="experience-timeline mt-9 pl-0 sm:pl-9">
          {experience.map((job) => (
            <article
              key={job.company}
              className="border-beam relative rounded-3xl border border-[#292929] bg-[#141414] p-5 sm:p-8"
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
              {job.company === profile.currentCompany && <ExperienceHighlights />}
            </article>
          ))}
        </TimelineLine>
      </div>
    </section>
  );
}
