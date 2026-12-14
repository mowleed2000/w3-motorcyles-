import { BUSINESS } from "@/lib/business";

export function Stars({ value = BUSINESS.rating }: { value?: number }) {
  return (
    <span className="stars" aria-hidden="true">
      {Array.from({ length: 5 }, (_, index) => {
        const fill = Math.max(0, Math.min(1, value - index));
        return (
          <svg key={index} viewBox="0 0 20 20" className="star" focusable="false">
            <defs>
              <linearGradient id={`star-${index}-${String(value).replace(".", "")}`}>
                <stop offset={`${fill * 100}%`} stopColor="currentColor" />
                <stop offset={`${fill * 100}%`} stopColor="transparent" />
              </linearGradient>
            </defs>
            <path
              d="M10 1.6 12.4 7l5.9.5-4.5 3.8 1.4 5.7L10 14.2 4.8 17l1.4-5.7L1.7 7.5 7.6 7z"
              fill={`url(#star-${index}-${String(value).replace(".", "")})`}
              stroke="currentColor"
              strokeWidth="1.2"
            />
          </svg>
        );
      })}
    </span>
  );
}

export function RatingBadge({ compact = false }: { compact?: boolean }) {
  return (
    <a className={compact ? "rating rating-compact" : "rating"} href={BUSINESS.googleUrl}>
      <span className="rating-value">{BUSINESS.rating.toFixed(1)}</span>
      <span>
        <Stars />
        <span className="rating-count">
          {BUSINESS.reviewCount} Google reviews
        </span>
      </span>
    </a>
  );
}
