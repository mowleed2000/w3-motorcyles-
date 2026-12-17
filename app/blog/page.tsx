import type { Metadata } from "next";
import Link from "next/link";
import { POSTS } from "@/lib/content";

const src = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${path}`;

export const metadata: Metadata = {
  title: "Riding and workshop advice | W3 Motorcycles",
  description: "Short guides on motorcycle MOTs, servicing, brakes and chain care.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <>
      <header className="page-hero">
        <p className="kicker">Advice</p>
        <h1>Workshop notes</h1>
        <p className="lede">Short guides for keeping a motorcycle legal and rideable.</p>
      </header>
      <section className="section">
        <div className="cards">
          {POSTS.map((post) => (
            <article key={post.slug} className="card">
              <Link href={`/blog/${post.slug}`}>
                <img src={src(post.image)} alt={post.alt} width={800} height={533} />
              </Link>
              <div className="card-body">
                <h3>
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h3>
                <p>{post.summary}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
