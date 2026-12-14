import type { Review } from "@/lib/reviews";

export function ReviewList({ reviews }: { reviews: Review[] }) {
  return (
    <div className="review-grid">
      {reviews.map((review) => (
        <figure key={review.id} className="review">
          <blockquote>
            <p>{review.text}</p>
          </blockquote>
          <figcaption>
            <span>{review.name}</span>
            <span>{review.dateLabel}</span>
            <a href={review.sourceUrl}>
              {review.source}
              {review.excerpt ? " · excerpt" : ""}
            </a>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
