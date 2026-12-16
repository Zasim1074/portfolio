import React from "react";
import { render, screen } from "@testing-library/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { afterAll, describe, expect, it, vi } from "vitest";

vi.mock("@/components/HeroVisual", () => ({
  HeroVisual: () => <div data-testid="hero-visual" />,
}));
vi.mock("@/components/ExperienceHighlights", () => ({
  ExperienceHighlights: () => <div data-testid="experience-highlights" />,
}));
vi.mock("@/components/ProjectsCylindricalCanvas", () => ({
  ProjectsCylindricalCanvas: () => <div data-testid="projects-cylindrical-canvas" />,
}));
vi.mock("@/components/ContactForm", () => ({
  ContactForm: () => <form aria-label="contact form" />,
}));

import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Experience } from "@/components/Experience";
import { Skills } from "@/components/Skills";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Projects } from "@/components/Projects";

describe("portfolio sections", () => {
  afterAll(() => {
    ScrollTrigger.getAll().forEach((st) => st.kill());
  });

  it("renders the hero copy and primary actions", () => {
    render(<Hero />);
    expect(screen.getByRole("heading", { name: /Building digital experiences that work/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Explore my work/i })).toHaveAttribute("href", "#projects");
    expect(screen.getByRole("link", { name: /Let’s talk/i })).toHaveAttribute("href", "#contact");
  });

  it("renders the about profile and links", () => {
    render(<About />);
    expect(screen.getByText(/Hello, I'm/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "LinkedIn" })).toHaveAttribute("href", expect.stringContaining("linkedin"));
    expect(screen.getByRole("link", { name: /More about me/i })).toHaveAttribute("href", "/about");
  });

  it("renders experience details and resume link", () => {
    render(<Experience />);
    expect(screen.getByRole("heading", { name: /Experience/i })).toBeInTheDocument();
    expect(screen.getByText("Frontend Developer")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /View Resume/i })).toHaveAttribute("target", "_blank");
  });

  it("renders all skill groups, domain tabs, and items", () => {
    render(<Skills />);
    expect(screen.getByRole("heading", { name: /Technical Skills/i })).toBeInTheDocument();
    expect(screen.getByText(/05 DOMAINS · 33 TOOLS/i)).toBeInTheDocument();
    ["Frontend", "Backend", "Database", "Testing", "Tools & Deployment"].forEach((group) => {
      expect(screen.getByRole("heading", { name: group })).toBeInTheDocument();
      expect(screen.getByRole("button", { name: new RegExp(group, "i") })).toBeInTheDocument();
    });
    expect(screen.getByText("React.js")).toBeInTheDocument();
    expect(screen.getByText("FastAPI")).toBeInTheDocument();
    expect(screen.getByText("PostgreSQL")).toBeInTheDocument();
    expect(screen.getByText("Docker")).toBeInTheDocument();
  });

  it("renders the contact section with direct channels and form", () => {
    render(<Contact />);
    expect(screen.getByRole("heading", { name: /Contact/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "LinkedIn" })).toHaveAttribute("href", expect.stringContaining("linkedin"));
    expect(screen.getByRole("link", { name: "Gmail" })).toHaveAttribute("href", expect.stringContaining("mailto:"));
    expect(screen.getByRole("link", { name: "GitHub" })).toHaveAttribute("href", expect.stringContaining("github"));
    expect(screen.getByRole("link", { name: "Resume" })).toBeInTheDocument();
    expect(screen.getByRole("form", { name: "contact form" })).toBeInTheDocument();
  });

  it("renders the footer identity", () => {
    render(<Footer />);
    expect(screen.getByText("Jaseem Quraishi")).toBeInTheDocument();
    expect(screen.getByText("Full Stack Software Engineer")).toBeInTheDocument();
  });

  it("renders the project section and GitHub link", () => {
    render(<Projects />);
    expect(screen.getByRole("heading", { name: "Projects." })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "GitHub" })).toHaveAttribute(
      "href",
      expect.stringContaining("github.com"),
    );
    expect(screen.getByRole("link", { name: /Explore more work/i })).toHaveAttribute("href", "/work");
  });
});
