import React from "react";
import { render, screen, within } from "@testing-library/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { afterAll, describe, expect, it } from "vitest";
import { engineeringHighlights } from "@/lib/data";
import { ExperienceHighlights } from "@/components/ExperienceHighlights";

describe("ExperienceHighlights", () => {
  afterAll(() => {
    ScrollTrigger.getAll().forEach((st) => st.kill());
  });

  it("renders all impact highlights and working view card in one horizontal row", () => {
    const { unmount } = render(<ExperienceHighlights />);

    expect(screen.getByRole("heading", { name: "FloorWalk impact highlights" })).toBeInTheDocument();
    expect(screen.getAllByRole("article")).toHaveLength(engineeringHighlights.length + 1);

    engineeringHighlights.forEach((item) => {
      if (item.value === "2 · 4 · 2 · 1") {
        const card = screen.getByText(item.label).closest("article")!;
        for (const [label, count] of [["Static websites", "2"], ["Dynamic portals", "4"], ["Mobile applications", "2"], ["CRM", "1"]]) {
          expect(within(card).getByText(label).parentElement).toHaveTextContent(count);
        }
      } else {
        expect(screen.getByText(item.value)).toBeInTheDocument();
      }
      expect(screen.getByText(item.label)).toBeInTheDocument();
    });

    expect(() => unmount()).not.toThrow();
  });
});
