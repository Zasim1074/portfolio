"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/lib/data";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState("home");

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.href.slice(1)))
      .filter((element): element is HTMLElement => Boolean(element));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveLink(visible.target.id);
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: [0, 0.25, 0.5, 0.75] },
    );
    sections.forEach((section) => observer.observe(section));
    const updateScrolled = () =>
      setIsScrolled((current) => {
        const next = window.scrollY > 18;
        return current === next ? current : next;
      });
    window.addEventListener("scroll", updateScrolled, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateScrolled);
    };
  }, []);

  return (
    <header
      className={`glass-header sticky top-0 z-50 ${
        isScrolled
          ? "shadow-sm shadow-slate-900/5 dark:shadow-slate-950/20"
          : ""
      }`}
    >
      <div className="flex h-16 w-full items-center justify-between gap-3 px-4 md:px-[90px]">
        <div>
          <Link
            href="/"
            className="group relative inline-flex items-baseline whitespace-nowrap py-1 focus-visible:rounded-md"
          >
            <span className="font-display text-lg font-extrabold tracking-[-0.055em] text-ink dark:text-white sm:text-xl">
              jaseem
            </span>
            <span className="font-serif text-[1.06em] italic font-normal tracking-[-0.02em] text-[#BDBDBD] transition-colors duration-200 group-hover:text-white">
              -codes
            </span>
            <span
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-white via-[#BDBDBD] to-transparent transition-transform duration-300 group-hover:scale-x-100"
            />
          </Link>
        </div>

        <nav aria-label="Primary navigation" className="hidden items-center gap-2 text-xs font-medium md:flex lg:gap-4 lg:text-sm xl:gap-6">
          {navLinks.map((link) => {
            const isActive = link.href === "/work" ? pathname === "/work" : pathname === "/" && activeLink === link.href.replace("#", "");
            return (
              <a
                key={link.href}
                href={link.href.startsWith("#") && pathname !== "/" ? `/${link.href}` : link.href}
                aria-current={isActive ? "location" : undefined}
                className={`relative isolate px-1 py-2 transition-colors ${
                  isActive
                    ? "text-accent dark:text-accent-dark"
                    : "text-muted hover:text-ink dark:text-muted-dark dark:hover:text-ink-dark"
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute -inset-x-2 inset-y-0 -z-10 rounded-full border border-[#292929] bg-[#141414] transition-[opacity,transform] duration-300 ${isActive ? "scale-100 opacity-100" : "scale-95 opacity-0"}`}
                />
              </a>
            );
          })}
        </nav>

        <a href={pathname === "/" ? "#contact" : "/#contact"} className="hidden min-h-11 items-center whitespace-nowrap rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#080808] transition-transform hover:-translate-y-0.5 md:inline-flex lg:px-5 lg:text-sm">Let&apos;s Connect</a>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#292929] text-ink-dark hover:border-[#555555] md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((current) => !current)}
        >
          {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
        </button>
      </div>

      {open ? (
        <div
          id="mobile-navigation"
          className="border-t border-[#292929] bg-[#0D0D0D]/95 px-4 py-4 md:hidden"
        >
          <nav aria-label="Mobile navigation" className="section-inner grid gap-1 sm:grid-cols-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href.startsWith("#") && pathname !== "/" ? `/${link.href}` : link.href}
                aria-current={
                  (link.href === "/work" ? pathname === "/work" : pathname === "/" && activeLink === link.href.slice(1)) ? "location" : undefined
                }
                onClick={() => setOpen(false)}
                className="min-h-11 rounded-lg px-3 py-3 text-sm font-medium text-muted-dark transition-colors hover:bg-surface2-dark hover:text-ink-dark"
              >
                {link.label}
              </a>
            ))}
          </nav>


        </div>
      ) : null}
    </header>
  );
}
