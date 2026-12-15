import { describe, expect, it } from "vitest";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";

describe("portfolio SEO routes", () => {
  it("allows indexing and points to the sitemap", () => {
    expect(robots()).toEqual({
      rules: { userAgent: "*", allow: "/" },
      sitemap: "https://jaseem-codes.vercel.app/sitemap.xml",
    });
  });

  it("lists the public portfolio routes", () => {
    expect(sitemap().map((entry) => entry.url)).toEqual([
      "https://jaseem-codes.vercel.app/",
      "https://jaseem-codes.vercel.app/work",
      "https://jaseem-codes.vercel.app/about",
    ]);
  });
});
