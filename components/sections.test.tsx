import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/HeroVisual", () => ({
  HeroVisual: () => <div data-testid="hero-visual" />,
}));
vi.mock("@/components/ExperienceHighlights", () => ({
  ExperienceHighlights: () => <div data-testid="experience-highlights" />,
}));
vi.mock("@/components/FeaturedDevice", () => ({
  FeaturedDevice: () => <div data-testid="featured-device" />,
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
    expect(screen.getByRole("heading", { name: "Experience" })).toBeInTheDocument();
    expect(screen.getByText("Frontend Developer")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /View Resume/i })).toHaveAttribute("target", "_blank");
  });

  it("renders all skill groups, domain tabs, and items", () => {
    render(<Skills />);
    expect(screen.getByRole("heading", { name: "Technical Skills" })).toBeInTheDocument();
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

  it("renders the contact section with the form", () => {
    render(<Contact />);
    expect(screen.getByRole("heading", { name: "Contact" })).toBeInTheDocument();
    expect(screen.getByRole("form", { name: "contact form" })).toBeInTheDocument();
  });

  it("renders the footer identity", () => {
    render(<Footer />);
    expect(screen.getByText("Jaseem Quraishi")).toBeInTheDocument();
    expect(screen.getByText("Full Stack Software Engineer")).toBeInTheDocument();
  });

  it("renders the project section and work link", () => {
    render(<Projects />);
    expect(screen.getByRole("heading", { name: "Selected Work" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Explore all selected work/i })).toHaveAttribute("href", "/work");
  });
});
