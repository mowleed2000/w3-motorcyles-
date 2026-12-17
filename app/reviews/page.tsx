import type { Metadata } from "next";
import { ReviewCarousel } from "@/components/ReviewCarousel";

export const metadata: Metadata = {
  title: "Google reviews | W3 Motorcycles, Acton",
  description: "4.6 from 318 Google reviews of W3 Motorcycles, Acton.",
  alternates: { canonical: "/reviews" },
};

export default function ReviewsPage() {
  return (
    <>
      <header className="page-hero">
        <p className="kicker">Reviews</p>
        <h1>Google reviews</h1>
      </header>
      <ReviewCarousel />
    </>
  );
}
