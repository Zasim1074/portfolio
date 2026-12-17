import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/Navbar", () => ({
  Navbar: () => <div data-testid="navbar" />,
}));
vi.mock("@/components/Footer", () => ({
  Footer: () => <footer data-testid="footer" />,
}));
vi.mock("@/components/Hero", () => ({
  Hero: () => <div data-testid="hero" />,
}));
vi.mock("@/components/PortraitTransition", () => ({
  PortraitTransition: () => <div data-testid="portrait-transition" />,
}));
vi.mock("@/components/About", () => ({
  About: () => <div data-testid="about" />,
}));
vi.mock("@/components/Experience", () => ({
  Experience: () => <div data-testid="experience" />,
}));
vi.mock("@/components/Projects", () => ({
  Projects: () => <div data-testid="projects" />,
}));
vi.mock("@/components/Skills", () => ({
  Skills: () => <div data-testid="skills" />,
}));
vi.mock("@/components/Contact", () => ({
  Contact: () => <div data-testid="contact" />,
}));
vi.mock("@/components/Education", () => ({
  Education: () => <div data-testid="education" />,
}));
vi.mock("@/components/ConceptLab", () => ({
  ConceptLab: () => <div data-testid="concept-lab" />,
}));
vi.mock("@/components/motion", () => ({
  Reveal: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));

import Home from "@/app/page";
import WorkPage, { metadata as workMetadata } from "@/app/work/page";
import AboutPage, { metadata as aboutMetadata } from "@/app/about/page";
import ConceptsPage, { metadata as conceptsMetadata } from "@/app/concepts/page";

describe("portfolio routes", () => {
  it("composes every homepage section", () => {
    render(<Home />);
    ["hero", "portrait-transition", "about", "experience", "projects", "skills", "contact"].forEach((testId) =>
      expect(screen.getByTestId(testId)).toBeInTheDocument(),
    );
  });

  it("renders all projects on the work page", () => {
    render(<WorkPage />);
    expect(screen.getByRole("heading", { name: /From real problems to working software/i })).toBeInTheDocument();
    ["TrackHire", "Build IT", "Blue Ribbon Bakery", "Hotel Sanwariya", "StockBridge", "LLM Reliability Lab", "ServicePulse"].forEach((title) =>
      expect(screen.getByRole("heading", { name: title })).toBeInTheDocument(),
    );
  });

  it("renders the about page and connection links", () => {
    render(<AboutPage />);
    expect(screen.getByRole("heading", { name: "About Jaseem Quraishi" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Send an enquiry/i })).toHaveAttribute("href", "/#contact");
  });

  it("renders the concepts page", () => {
    render(<ConceptsPage />);
    expect(screen.getByTestId("concept-lab")).toBeInTheDocument();
  });

  it("defines route metadata", () => {
    expect(workMetadata.alternates?.canonical).toBe("/work");
    expect(aboutMetadata.alternates?.canonical).toBe("/about");
    expect(conceptsMetadata.robots).toEqual({ index: false, follow: false });
  });
});
