import React from "react";
import { render, screen } from "@testing-library/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { afterAll, describe, expect, it, vi } from "vitest";
import { featuredWork } from "@/lib/work";

vi.mock("@/components/ProjectsCylindricalCanvas", () => ({
  ProjectsCylindricalCanvas: () => <div data-testid="projects-cylindrical-canvas" />,
}));

import { ProjectsGallery3D } from "@/components/ProjectsGallery3D";

describe("ProjectsGallery3D", () => {
  afterAll(() => {
    ScrollTrigger.getAll().forEach((st) => st.kill());
  });

  it("renders featured projects in a horizontal row with stationary header and footer", () => {
    const { unmount } = render(<ProjectsGallery3D />);

    expect(screen.getByText("// SELECTED WORK")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Projects." })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "GitHub" })).toHaveAttribute(
      "href",
      expect.stringContaining("github.com"),
    );
    expect(screen.getByRole("link", { name: /Explore more work/i })).toHaveAttribute("href", "/work");

    const cards = screen.getAllByRole("article");
    expect(cards).toHaveLength(featuredWork.length);

    featuredWork.forEach((project) => {
      expect(screen.getByRole("heading", { name: project.title })).toBeInTheDocument();
    });

    expect(() => unmount()).not.toThrow();
  });
});
