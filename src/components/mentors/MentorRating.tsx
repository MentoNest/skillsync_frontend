export type MentorRatingProps = {
  rating: number;
  reviewCount?: number;
  maxRating?: number;
  size?: "sm" | "md";
  className?: string;
};

function StarIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.367 2.447a1 1 0 00-.364 1.118l1.286 3.957c.3.921-.755 1.688-1.539 1.118l-3.367-2.447a1 1 0 00-1.175 0l-3.367 2.447c-.784.57-1.838-.197-1.539-1.118l1.286-3.957a1 1 0 00-.364-1.118L2.063 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.957z" />
    </svg>
  );
}

export default function MentorRating({
  rating,
  reviewCount,
  maxRating = 5,
  size = "sm",
  className = "",
}: MentorRatingProps) {
  const safeMax = maxRating > 0 ? Math.floor(maxRating) : 5;
  const clampedRating = Math.min(Math.max(Number.isFinite(rating) ? rating : 0, 0), safeMax);
  const formattedRating = clampedRating.toFixed(1);
  const starSize = size === "md" ? "h-5 w-5" : "h-4 w-4";
  const textSize = size === "md" ? "text-sm" : "text-xs";

  const countLabel =
    typeof reviewCount === "number"
      ? ` based on ${reviewCount} ${reviewCount === 1 ? "review" : "reviews"}`
      : "";

  const ariaLabel = `Rated ${formattedRating} out of ${safeMax} stars${countLabel}`;

  return (
    <div
      role="img"
      aria-label={ariaLabel}
      className={`inline-flex items-center gap-1.5 ${className}`}
    >
      <div aria-hidden="true" className="flex items-center gap-0.5">
        {Array.from({ length: safeMax }, (_, index) => {
          const fillPercent = Math.min(Math.max((clampedRating - index) * 100, 0), 100);

          return (
            <span key={index} className={`relative inline-block ${starSize}`}>
              <StarIcon className={`${starSize} text-zinc-200 dark:text-zinc-700`} />
              {fillPercent > 0 && (
                <span
                  className="absolute inset-y-0 left-0 overflow-hidden"
                  style={{ width: `${fillPercent}%` }}
                >
                  <StarIcon className={`${starSize} text-amber-400`} />
                </span>
              )}
            </span>
          );
        })}
      </div>

      <span
        aria-hidden="true"
        className={`font-semibold text-zinc-900 dark:text-zinc-100 ${textSize}`}
      >
        {formattedRating}
      </span>

      {typeof reviewCount === "number" && (
        <span
          aria-hidden="true"
          className={`text-zinc-500 dark:text-zinc-400 ${textSize}`}
        >
          ({reviewCount})
        </span>
      )}
    </div>
  );
}
