import { FileText, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { profile } from "@/lib/data";
import { ContactForm } from "@/components/ContactForm";
import { Reveal, SpotlightCard, TextReveal } from "@/components/motion";

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="section relative"
    >
      <div className="section-inner">
        <div className="contact-grid">
          <div className="contact-copy">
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
          </div>

          <Reveal delay={0.16} className="min-w-0">
            <SpotlightCard className="rounded-3xl">
              <div className="contact-form-shell border-beam">
                <ContactForm />
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
