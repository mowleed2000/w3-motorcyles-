import type { MetadataRoute } from "next";
import { POSTS } from "@/lib/content";
import { siteUrl } from "@/lib/schema";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  const paths = ["", "/services", "/book", "/about", "/reviews", "/contact", "/blog", ...POSTS.map((post) => `/blog/${post.slug}`)];
  return paths.map((path) => ({
    url: path ? `${base}${path}` : base,
    changeFrequency: "weekly" as const,
    priority: path ? 0.7 : 1,
  }));
}
