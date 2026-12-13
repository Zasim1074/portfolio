import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/work"].map((path) => ({ url: `https://jaseem-codes.vercel.app${path}`, lastModified: new Date() }));
}
