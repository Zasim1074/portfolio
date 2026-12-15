import { profile } from "@/lib/data";
import { Github, Linkedin, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-bg-dark/70 py-8">
      <div className="section-inner grid gap-4 px-4 text-sm text-muted-dark sm:grid-cols-3 sm:items-center sm:px-8">
        <div>
          <p className="font-medium text-ink-dark">{profile.name}</p>
          <p className="mono-label mt-1">{profile.role}</p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 transition-colors hover:text-ink-dark"
          >
            <Github size={16} aria-hidden="true" />
            GitHub
          </a>
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 transition-colors hover:text-ink-dark"
          >
            <Linkedin size={16} aria-hidden="true" />
            LinkedIn
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex min-h-11 items-center gap-2 transition-colors hover:text-ink-dark"
          >
            <Mail size={16} aria-hidden="true" />
            Email
          </a>
        </div>
        <p className="text-center sm:text-right">
          © {new Date().getFullYear()} {profile.name}
        </p>
      </div>
    </footer>
  );
}
