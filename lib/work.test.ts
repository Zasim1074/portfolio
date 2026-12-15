import { describe, expect, it } from "vitest";
import { featuredWork, work } from "@/lib/work";

describe("work data", () => {
  it("keeps every project in the full work list", () => {
    expect(work.map((project) => project.title)).toEqual([
      "TrackHire",
      "Build IT",
      "Blue Ribbon Bakery",
      "Hotel Sanwariya",
      "StockBridge",
      "LLM Reliability Lab",
      "ServicePulse",
    ]);
  });

  it("excludes Hotel Sanwariya and ServicePulse from the homepage row", () => {
    expect(featuredWork.map((project) => project.title)).toEqual([
      "TrackHire",
      "Build IT",
      "Blue Ribbon Bakery",
      "StockBridge",
      "LLM Reliability Lab",
    ]);
  });

  it("keeps excluded projects available in the full work list", () => {
    expect(work.some((project) => project.title === "Hotel Sanwariya")).toBe(true);
    expect(work.some((project) => project.title === "ServicePulse")).toBe(true);
  });
});
