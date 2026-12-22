import type { Metadata } from "next";
import { siteUrl } from "@/lib/schema";

const SHARE_IMAGE = {
  url: `${siteUrl()}/images/shopfront.webp`,
  width: 1200,
  height: 900,
  alt: "W3 Motorcycles shopfront at 12–14 The Vale, Acton",
};

export function pageUrl(path: string) {
  const base = siteUrl();
  if (!path || path === "/") return `${base}/`;
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${base}${clean.endsWith("/") ? clean : `${clean}/`}`;
}

export function pageMeta({
  title,
  description,
  path,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
}): Metadata {
  const url = pageUrl(path);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: "W3 Motorcycles",
      locale: "en_GB",
      type,
      images: [SHARE_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [SHARE_IMAGE.url],
    },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: pageUrl(item.path),
    })),
  };
}
