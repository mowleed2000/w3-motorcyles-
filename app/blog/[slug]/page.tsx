import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { POSTS, postBySlug } from "@/lib/content";
import { breadcrumbJsonLd, pageMeta, pageUrl } from "@/lib/seo";

const src = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${path}`;

export function generateStaticParams() {
  return POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = postBySlug(slug);
  if (!post) return { title: "Article" };
  return pageMeta({
    title: `${post.title} | W3 Motorcycles`,
    description: post.description,
    path: `/blog/${post.slug}/`,
    type: "article",
  });
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = postBySlug(slug);
  if (!post) notFound();
  const related = post.related.map((item) => postBySlug(item)).filter((item) => item !== undefined);

  return (
    <article>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Advice", path: "/blog/" },
          { name: post.title, path: `/blog/${post.slug}/` },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.description,
          image: `${pageUrl("/")}${post.image.replace(/^\//, "")}`,
          mainEntityOfPage: pageUrl(`/blog/${post.slug}/`),
          author: { "@type": "Organization", name: "W3 Motorcycles" },
          publisher: { "@type": "Organization", name: "W3 Motorcycles" },
        }}
      />
      <header className="post-hero">
        <img src={src(post.image)} alt={post.alt} width={post.width} height={post.height} loading="lazy" decoding="async" />
        <div className="page-hero">
          <p className="kicker">Advice</p>
          <h1>{post.title}</h1>
          <p className="lede">{post.summary}</p>
        </div>
      </header>
      <div className="section prose">
        <aside className="takeaways">
          <h2>Key takeaways</h2>
          <ul>
            {post.takeaways.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </aside>
        {post.sections.map((section) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {section.bullets ? (
              <ul>
                {section.bullets.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}
        <aside className="callout">
          <h2>Book the workshop</h2>
          <p>MOT testing is £29.65. Other work is quoted before it starts.</p>
          <p className="hero-actions">
            <Link className="btn btn-primary" href="/book">
              Book your MOT
            </Link>
            <Link className="btn btn-ghost" href="/services">
              View services
            </Link>
          </p>
        </aside>
        <h2>Related guides</h2>
        <div className="cards">
          {related.map((item) => (
            <article key={item.slug} className="card">
              <Link href={`/blog/${item.slug}`} className="card-link">
                <img src={src(item.image)} alt="" width={item.width} height={item.height} loading="lazy" decoding="async" />
                <span className="card-body">
                  <h3>{item.title}</h3>
                  <span>{item.summary}</span>
                </span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </article>
  );
}
