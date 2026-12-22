import type { Metadata } from "next";
import { GoogleMark } from "@/components/GoogleMark";
import { JsonLd } from "@/components/JsonLd";
import { Stars } from "@/components/Stars";
import { BUSINESS } from "@/lib/business";
import { REVIEWS } from "@/lib/reviews";
import { breadcrumbJsonLd, pageMeta } from "@/lib/seo";

const src = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${path}`;

export const metadata: Metadata = pageMeta({
  title: "Google reviews | W3 Motorcycles, Acton",
  description: "4.6 from 318 Google reviews of W3 Motorcycles, Acton.",
  path: "/reviews/",
});

export default function ReviewsPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Reviews", path: "/reviews/" }])} />
      <header className="reviews-hero">
        <img src={src("/images/shop/yamaha-r6.webp")} alt="A Yamaha R6 outside the shop" width={900} height={675} loading="lazy" decoding="async" />
        <div className="page-hero">
          <p className="kicker">Reviews</p>
          <h1>Google reviews</h1>
          <p className="review-score">
            <GoogleMark size={28} />
            <Stars />
            <strong>4.6</strong>
            <span>318 Google reviews</span>
          </p>
          <p className="hero-actions">
            <a className="btn btn-primary" href={BUSINESS.googleUrl}>
              See reviews on Google
            </a>
            <a className="btn btn-ghost" href={BUSINESS.googleUrl}>
              Leave a review
            </a>
          </p>
        </div>
      </header>
      <section className="section">
        <h2>What riders have said</h2>
        <div className="review-grid review-grid-3">
          {REVIEWS.map((review) => (
            <figure key={review.id} className="review">
              <GoogleMark />
              <blockquote>
                <p>{review.text}</p>
              </blockquote>
              <figcaption>
                <span>{review.name}</span>
                <span>{review.dateLabel}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  );
}
