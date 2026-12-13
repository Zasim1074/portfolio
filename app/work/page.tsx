import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Github } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/motion";

export const metadata: Metadata = {
  title: "Selected Work | Jaseem Quraishi",
  description: "Selected full-stack applications, AI engineering experiments, and client projects by Jaseem Quraishi.",
  alternates: { canonical: "/work" },
};

const work = [
  {
    title: "TrackHire", category: "FULL-STACK PRODUCT", number: "01",
    description: "A job search and recruiting platform connecting candidate applications with recruiter workflows.",
    details: "Role-based access, private resume handling, interviews and application tracking, backed by a FastAPI and PostgreSQL API.",
    stack: ["React", "FastAPI", "PostgreSQL", "JWT"],
    repo: "https://github.com/Zasim1074/track-hire", live: "https://track-hire-jq.vercel.app/", image: "/projects/trackhire-jobs.png",
  },
  {
    title: "LLM Reliability Lab", category: "AI ENGINEERING / MVP", number: "02",
    description: "A local-first workspace for investigating how LLM applications behave, perform, and respond to adversarial inputs.",
    details: "Semantic-cache benchmarks, model evaluation, bias diagnostics and a pattern-based prompt-injection test harness. Demo scores are clearly labeled.",
    stack: ["Next.js", "FastAPI", "Python", "PostgreSQL"],
    repo: "https://github.com/Zasim1074/llm-reliability-lab", live: "", image: "",
  },
  {
    title: "StockBridge", category: "BUSINESS APPLICATION / MVP", number: "03",
    description: "A shared workspace for distribution teams to follow orders, inventory, deliveries and payments.",
    details: "Connects sales, warehouse, delivery and finance workflows with stock visibility, role-based actions and approvals. An evolving MVP.",
    stack: ["React", "FastAPI", "PostgreSQL", "Supabase"],
    repo: "https://github.com/Zasim1074/stockbridge", live: "", image: "",
  },
  {
    title: "RefundAI", category: "AI PRODUCT / DEMO", number: "04",
    description: "A customer-support demo that explores how an AI assistant can handle e-commerce refund requests.",
    details: "Combines tool calling, mock CRM data and refund-policy validation with a dashboard for reviewing the agent's reasoning.",
    stack: ["Next.js", "TypeScript", "OpenAI", "Zod"],
    repo: "https://github.com/Zasim1074/ai-cx-support-agent", live: "", image: "",
  },
  {
    title: "Hotel Sanwariya", category: "CLIENT WEBSITE", number: "05",
    description: "A responsive hotel website that helps guests explore rooms and contact the property.",
    details: "Room information, photographs, guest reviews and direct phone and WhatsApp enquiry paths.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    repo: "https://github.com/Zasim1074/hotel_sanwariya", live: "https://sanwariyahotel.com/", image: "",
  },
  {
    title: "ServicePulse", category: "DATA / DASHBOARD", number: "06",
    description: "An operations dashboard for exploring service demand, reliability and spend across a 30-day dataset.",
    details: "Includes service and date filters, explicit data-quality handling, and a transparent heuristic for surfacing error-rate regressions.",
    stack: ["Next.js", "JavaScript", "Data visualization"],
    repo: "https://github.com/Zasim1074/safeai-ops-dashboard", live: "", image: "",
  },
];

export default function WorkPage() {
  return <>
    <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-surface focus:p-3">Skip to content</a>
    <Navbar />
    <main id="main-content" className="work-page">
      <section className="section-inner work-intro">
        <Reveal><span className="work-kicker">{"// SELECTED WORK — 01 / 06"}</span></Reveal>
        <Reveal delay={0.06}><h1>Work that<br /><span>speaks for itself.</span></h1></Reveal>
        <Reveal delay={0.12}><div className="work-intro-bottom"><p>A selection of applications, experiments and client projects built around real workflows and useful ideas.</p><a href="#work-list">EXPLORE PROJECTS <ArrowDownRight size={16} /></a></div></Reveal>
      </section>
      <section id="work-list" className="section-inner work-list" aria-label="Selected projects">
        {work.map((project) => <Reveal as="article" key={project.number} className="work-item">
          <div className="work-item-top"><span>{project.number} / PROJECT</span><span>{project.category}</span></div>
          <div className="work-item-grid">
            <div className="work-item-copy"><h2>{project.title}</h2><p className="work-description">{project.description}</p><p className="work-details">{project.details}</p><div className="work-tags">{project.stack.map((item) => <span key={item}>{item}</span>)}</div><div className="work-links"><a href={project.repo} target="_blank" rel="noopener noreferrer"><Github size={16} /> View source <ArrowUpRight size={15} /></a>{project.live && <a href={project.live} target="_blank" rel="noopener noreferrer">Live project <ArrowUpRight size={15} /></a>}</div></div>
            {project.image ? <div className="work-preview"><Image src={project.image} alt="TrackHire job search interface" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover object-top" /></div> : <div className="work-typography" aria-hidden="true"><span>{project.number}</span><strong>{project.title}</strong><small>{project.category}</small></div>}
          </div>
        </Reveal>)}
      </section>
      <section className="section-inner work-end"><div><span className="work-kicker">{"// HAVE AN IDEA?"}</span><h2>Let&apos;s make<br />something useful.</h2></div><Link href="/#contact">Get in touch <ArrowUpRight size={19} /></Link></section>
    </main>
    <Footer />
  </>;
}
