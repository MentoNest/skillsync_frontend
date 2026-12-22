export default function TrendingDiscussionBadge() {
  return (
    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-800 ring-1 ring-amber-300 dark:bg-amber-950/50 dark:text-amber-200 dark:ring-amber-800">
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        fill="currentColor"
        className="h-3.5 w-3.5"
      >
        <path d="M10.8 1.7c.2 2.5-1.1 3.5-2.2 4.8C7.5 7.8 7 9 7.3 10.3c-.7-.4-1.1-1.1-1.2-2C4.6 9.6 4 11 4 12.5a6 6 0 0 0 12 0c0-3.3-2.2-7.1-5.2-10.8ZM10 17a3 3 0 0 1-3-3c0-1.4.8-2.7 2.3-4.2.2 1.2.8 1.8 1.6 2.5.8.7 1.1 1.2 1.1 1.8a2 2 0 0 1-2 2.9Z" />
      </svg>
      Trending
    </span>
  );
}
