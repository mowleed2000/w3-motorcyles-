import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/schema";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  return ["", "/services", "/book", "/about", "/reviews", "/contact"].map((path) => ({
    url: path ? `${base}${path}` : base,
    changeFrequency: "weekly",
    priority: path ? 0.7 : 1,
  }));
}
