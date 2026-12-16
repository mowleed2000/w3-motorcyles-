import type { Metadata } from "next";
import { ReviewList } from "@/components/ReviewList";
import { RatingBadge } from "@/components/Stars";
import { BUSINESS } from "@/lib/business";
import { HOME_REVIEWS } from "@/lib/reviews";

export const metadata: Metadata = {
  title: "Customer reviews | W3 Motorcycles, Acton",
  description: "W3 Motorcycles, Acton. 4.6 from 318 Google reviews.",
  alternates: { canonical: "/reviews" },
};

export default function ReviewsPage() {
  return (
    <>
      <header className="page-hero">
        <p className="kicker">Reviews</p>
        <h1>Customer reviews</h1>
        <p className="lede">
          {BUSINESS.rating.toFixed(1)} from {BUSINESS.reviewCount} Google reviews.{" "}
          <a href={BUSINESS.googleUrl}>Read our reviews on Google</a>
        </p>
        <RatingBadge />
      </header>
      <section className="section">
        <ReviewList reviews={HOME_REVIEWS} />
      </section>
    </>
  );
}
