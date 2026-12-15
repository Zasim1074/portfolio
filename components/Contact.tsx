import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/motion";

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="section relative"
    >
      <div className="section-inner">
        <Reveal>
          <h2 id="contact-title" className="mono-label text-cyan">
            Contact
          </h2>
        </Reveal>
        <Reveal delay={0.05} className="mt-3">
          <p className="font-display text-4xl font-semibold tracking-tight text-ink-dark sm:text-5xl">
            Let&apos;s build something useful.
          </p>
        </Reveal>
        <Reveal delay={0.1} className="mt-4">
          <p className="max-w-2xl text-base leading-relaxed text-muted-dark sm:text-lg">
            I&apos;m open to full stack and product engineering roles in India or
            remote. If you&apos;re building a product and need someone who can
            contribute across the stack, I&apos;d love to hear from you.
          </p>
        </Reveal>
        <Reveal delay={0.15} className="mt-8"><ContactForm /></Reveal>

      </div>
    </section>
  );
}
