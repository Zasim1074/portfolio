import Link from "next/link";
import { ExternalLink, Github } from "lucide-react";
import { profile } from "@/lib/data";
import { Reveal } from "@/components/motion";
import { FeaturedDevice } from "@/components/FeaturedDevice";

export function Projects() {
  return <section id="projects" aria-labelledby="projects-title" className="section relative">
    <div className="section-inner">
      <Reveal><h2 id="projects-title" className="mono-label text-cyan">Selected Work</h2></Reveal>
      <Reveal className="mt-4"><a href={profile.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-ink-dark transition-colors hover:border-white/60"><Github size={16} aria-hidden="true" /> GitHub profile</a></Reveal>
      <FeaturedDevice />
      <Reveal><div className="mt-16 flex flex-wrap gap-3"><Link href="/work" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-ink-dark transition-colors hover:border-white/60">Explore all selected work <ExternalLink size={15} aria-hidden="true" /></Link></div></Reveal>

    </div>
  </section>;
}
