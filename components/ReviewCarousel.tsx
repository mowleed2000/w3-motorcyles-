import { GoogleMark } from "@/components/GoogleMark";
import { Stars } from "@/components/Stars";
import { BUSINESS } from "@/lib/business";
import { HOME_REVIEWS } from "@/lib/reviews";

export function ReviewCarousel() {
  return (
    <section className="section" id="reviews">
      <div className="review-head">
        <GoogleMark size={28} />
        <div>
          <p className="review-score">
            <Stars />
            <strong>4.6</strong>
            <span>318 reviews</span>
          </p>
          <a href={BUSINESS.googleUrl}>See all reviews on Google</a>
        </div>
      </div>
      <div className="review-scroll">
        {HOME_REVIEWS.map((review) => (
          <figure key={review.id} className="review">
            <GoogleMark />
            <blockquote>
              <p>{review.text}</p>
            </blockquote>
            <figcaption>{review.name}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
