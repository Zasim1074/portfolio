import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Github, Linkedin, Mail, MessageSquare } from "lucide-react";
import { profile } from "@/lib/data";
import { Navbar } from "@/components/Navbar";
import { About } from "@/components/About";
import { Education } from "@/components/Education";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "About | Jaseem Quraishi",
  description: "Learn more about Jaseem Quraishi, his experience and education.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return <>
    <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-surface focus:p-3">Skip to content</a>
    <Navbar />
    <main id="main-content" className="about-page"><h1 className="sr-only">About Jaseem Quraishi</h1><About showMoreLink={false} /><Education />
      <section className="section" aria-labelledby="about-connect-title"><div className="section-inner">
        <h2 id="about-connect-title" className="mono-label text-cyan">Connect</h2>
        <p className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink-dark sm:text-4xl">You can connect with me on</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#292929] bg-[#141414] px-5 py-3 text-sm font-semibold text-ink-dark transition-colors hover:border-[#555555] hover:bg-[#202020]"><Linkedin size={16} aria-hidden="true" /> LinkedIn <ArrowUpRight size={15} aria-hidden="true" /></a>
          <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#292929] bg-[#141414] px-5 py-3 text-sm font-semibold text-ink-dark transition-colors hover:border-[#555555] hover:bg-[#202020]"><Github size={16} aria-hidden="true" /> GitHub <ArrowUpRight size={15} aria-hidden="true" /></a>
          <a href={`mailto:${profile.email}`} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#292929] bg-[#141414] px-5 py-3 text-sm font-semibold text-ink-dark transition-colors hover:border-[#555555] hover:bg-[#202020]"><Mail size={16} aria-hidden="true" /> Email</a>
          <Link href="/#contact" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#080808]"><MessageSquare size={16} aria-hidden="true" /> Send an enquiry</Link>
        </div>
      </div></section></main>
    <Footer />
  </>;
}
