import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Github } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { work } from "@/lib/work";
import { Reveal } from "@/components/motion";

export const metadata: Metadata = {
  title: "Selected Work | Jaseem Quraishi",
  description: "Selected full-stack applications, AI engineering experiments, and client projects by Jaseem Quraishi.",
  alternates: { canonical: "/work" },
};



export default function WorkPage() {
  return <>
    <a href="#main-content" className="skip-to-content">Skip to content</a>
    <Navbar />
    <main id="main-content" className="work-page">
      <section className="section-inner work-intro">
        <Reveal><h1>From real problems<br /><span>to working software.</span></h1></Reveal>
        <Reveal delay={0.12}><div className="work-intro-bottom"><p>Explore how I turn complex workflows into usable software — from full-stack recruiting and inventory platforms to AI reliability experiments and client websites. Dive into the features, technical decisions and source code.</p><a href="#work-list">EXPLORE {work.length} PROJECTS <ArrowDownRight size={16} /></a></div></Reveal>
      </section>
      <section id="work-list" className="section-inner work-list" aria-label="Selected projects">
        {work.map((project) => <Reveal as="article" key={project.number} className="work-item">
          <div className="work-item-top"><span>{project.number} / PROJECT</span><span>{project.category}</span></div>
          <div className="work-item-grid">
            <div className="work-item-copy"><h2>{project.title}</h2><p className="work-description">{project.description}</p><p className="work-details">{project.details}</p><div className="work-tags">{project.stack.map((item) => <span key={item}>{item}</span>)}</div><div className="work-links"><a href={project.repo} target="_blank" rel="noopener noreferrer"><Github size={16} /> View source <ArrowUpRight size={15} /></a>{project.live && <a href={project.live} target="_blank" rel="noopener noreferrer">Live project <ArrowUpRight size={15} /></a>}</div></div>
            {project.image ? <div className="work-preview"><Image src={project.image} alt={`${project.title} ${project.image.includes("-art.png") ? "illustrated project concept" : "project preview"}`} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover object-top" />{project.image.includes("-art.png") && <span className="work-image-label">AI-GENERATED VISUAL</span>}</div> : <div className="work-typography" aria-hidden="true"><span>{project.number}</span><strong>{project.title}</strong><small>{project.category}</small></div>}
          </div>
        </Reveal>)}
      </section>
      <section className="section-inner work-end"><p className="mono-label">Have an idea? Let&apos;s build something useful. <Link href="/#contact">Get in touch <ArrowUpRight size={13} /></Link></p></section>
    </main>
    <Footer />
  </>;
}
