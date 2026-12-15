import { describe, expect, it } from "vitest";
import {
  about,
  education,
  experience,
  navLinks,
  profile,
  projects,
  skills,
} from "@/lib/data";

describe("portfolio data", () => {
  it("defines the core profile and contact details", () => {
    expect(profile.name).toBe("Jaseem Quraishi");
    expect(profile.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
    expect(profile.profileImageUrl).toMatch(/^\/.+\.(png|jpg|jpeg|webp)$/);
  });

  it("provides complete about, experience, education and skills data", () => {
    expect(about.paragraphs.length).toBeGreaterThan(0);
    expect(experience[0].points.length).toBeGreaterThan(0);
    expect(education[0].degree).toContain("Information Technology");
    expect(skills.every((group) => group.items.length > 0)).toBe(true);
  });

  it("defines valid featured projects and navigation targets", () => {
    expect(projects).toHaveLength(3);
    expect(projects.every((project) => project.image.startsWith("/"))).toBe(true);
    expect(navLinks.every((link) => link.href.startsWith("#"))).toBe(true);
  });
});
