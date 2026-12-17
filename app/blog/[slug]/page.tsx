import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { POSTS } from "@/lib/content";

const src = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${path}`;

export function generateStaticParams() {
  return POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = POSTS.find((item) => item.slug === slug);
  if (!post) return { title: "Article" };
  return {
    title: `${post.title} | W3 Motorcycles`,
    description: post.summary,
    alternates: { canonical: `/blog/${post.slug}` },
  };
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = POSTS.find((item) => item.slug === slug);
  if (!post) notFound();

  return (
    <article>
      <header className="post-hero">
        <img src={src(post.image)} alt={post.alt} width={1600} height={900} />
        <div className="page-hero">
          <p className="kicker">Advice</p>
          <h1>{post.title}</h1>
          <p className="lede">{post.summary}</p>
        </div>
      </header>
      <div className="section prose">
        {post.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <p>
          <Link href="/book">Book your MOT</Link>
          {" · "}
          <Link href="/blog">All articles</Link>
        </p>
      </div>
    </article>
  );
}
