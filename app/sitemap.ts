import type { MetadataRoute } from "next";
import { POSTS } from "@/lib/content";
import { pageUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/services/",
    "/book/",
    "/about/",
    "/reviews/",
    "/contact/",
    "/blog/",
    "/privacy/",
    ...POSTS.map((post) => `/blog/${post.slug}/`),
  ];
  return paths.map((path) => ({
    url: pageUrl(path),
    changeFrequency: "weekly" as const,
    priority: path === "/" ? 1 : 0.7,
  }));
}
