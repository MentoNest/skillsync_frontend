type FeaturedMentorBadgeProps = {
  featured?: boolean;
  label?: string;
  className?: string;
};

export default function FeaturedMentorBadge({
  featured = true,
  label = "Featured",
  className = "",
}: FeaturedMentorBadgeProps) {
  if (!featured) {
    return null;
  }

  return (
    <span
      role="status"
      aria-label="Featured mentor"
      className={`inline-flex w-fit items-center gap-1.5 rounded-full border border-amber-300/80 bg-gradient-to-r from-amber-100 via-yellow-50 to-amber-100 px-2.5 py-1 text-xs font-semibold tracking-wide text-amber-900 shadow-xs dark:border-amber-500/40 dark:from-amber-950/80 dark:via-amber-900/60 dark:to-amber-950/80 dark:text-amber-200 ${className}`.trim()}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        fill="currentColor"
        className="h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.958a1 1 0 0 0 .95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.368 2.447a1 1 0 0 0-.364 1.118l1.287 3.958c.3.921-.755 1.688-1.54 1.118l-3.367-2.447a1 1 0 0 0-1.175 0l-3.368 2.447c-.784.57-1.838-.197-1.539-1.118l1.287-3.958a1 1 0 0 0-.364-1.118L2.063 9.385c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 0 0 .95-.69l1.286-3.958Z" />
      </svg>
      <span>{label}</span>
    </span>
  );
}
