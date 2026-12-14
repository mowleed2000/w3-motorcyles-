import type { Metadata } from "next";
import { ReviewList } from "@/components/ReviewList";
import { RatingBadge } from "@/components/Stars";
import { BUSINESS } from "@/lib/business";
import { REVIEWS } from "@/lib/reviews";

export const metadata: Metadata = {
  title: "Google reviews | W3 Motorcycles, Acton",
  description:
    "Published Google reviews of W3 Motorcycles at 12–14 The Vale, Acton. 4.6 from 318 reviews. Individual star ratings are on Google.",
  alternates: { canonical: "/reviews" },
};

export default function ReviewsPage() {
  return (
    <>
      <header className="page-hero">
        <p className="kicker">Reviews</p>
        <h1>4.6 from 318 Google reviews.</h1>
        <p className="lede">
          The number is the one on the Google Business Profile. A directory snapshot from late 2026
          still said 313, so the count moves. We have not invented quotes, names, or stars.
        </p>
        <RatingBadge />
      </header>
      <section className="section">
        <div className="prose">
          <p>
            The quotes below are real reviews republished by{" "}
            <a href="https://reviewbritain.com/london/151420-west-bikes-scooters-ltd">ReviewBritain</a>{" "}
            and{" "}
            <a href="https://www.chamberofcommerce.uk/business-directory/england/east-acton/motorcycle-shop/333358-west-london-bikes-scooters-ltd">
              Chamber of Commerce UK
            </a>
            , both of which attribute them to Google. Where a directory gave a calendar date, it is
            shown. Where it only said “3 years ago”, that is what we have repeated. Individual star
            ratings were not included on those copies. The numbers some directories print next to a
            name are not stars, so they are left off.
          </p>
          <p>
            This is a selection, mostly about the workshop rather than bike sales. It includes the
            spelling people actually used. It does not include every critical review. A 4.6 is not a
            5.{" "}
            <a href={BUSINESS.googleUrl}>Read the full set on Google, including the unhappy ones.</a>
          </p>
        </div>
        <ReviewList reviews={REVIEWS} />
      </section>
    </>
  );
}
