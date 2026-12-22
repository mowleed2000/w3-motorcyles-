import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { POSTS } from "@/lib/content";
import { breadcrumbJsonLd, pageMeta } from "@/lib/seo";

const src = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${path}`;

export const metadata: Metadata = pageMeta({
  title: "Riding and workshop advice | W3 Motorcycles",
  description: "Practical guides on motorcycle MOTs, servicing, winter care, brakes and chain maintenance.",
  path: "/blog/",
});

export default function BlogPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Advice", path: "/blog/" }])} />
      <header className="page-hero">
        <p className="kicker">Advice</p>
        <h1>Workshop notes</h1>
        <p className="lede">Practical guides for keeping a motorcycle legal and rideable.</p>
      </header>
      <section className="section">
        <h2>Latest guides</h2>
        <div className="cards">
          {POSTS.map((post) => (
            <article key={post.slug} className="card">
              <Link href={`/blog/${post.slug}`} className="card-link">
                <img src={src(post.image)} alt="" width={post.width} height={post.height} loading="lazy" decoding="async" />
                <span className="card-body">
                  <h3>{post.title}</h3>
                  <span>{post.summary}</span>
                </span>
              </Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
