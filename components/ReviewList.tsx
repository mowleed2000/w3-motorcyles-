import type { Review } from "@/lib/reviews";

export function ReviewList({ reviews }: { reviews: Review[] }) {
  return (
    <div className="review-grid">
      {reviews.map((review) => (
        <figure key={review.id} className="review">
          <blockquote>
            <p>{review.text}</p>
          </blockquote>
          <figcaption>{review.name}</figcaption>
        </figure>
      ))}
    </div>
  );
}
