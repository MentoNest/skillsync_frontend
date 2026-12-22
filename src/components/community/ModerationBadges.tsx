const base =
  "inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ring-1";

export function PinnedBadge() {
  return (
    <span className={`${base} bg-teal-50 text-teal-800 ring-teal-300 dark:bg-teal-950/50 dark:text-teal-200 dark:ring-teal-800`}>
      <svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor" className="h-3.5 w-3.5">
        <path d="M12.6 2.3a1 1 0 0 1 1.4 0l3.7 3.7a1 1 0 0 1 0 1.4l-1.3 1.3a1 1 0 0 1-1.1.2l-2.4 2.4.3 3a1 1 0 0 1-.3.8l-.7.7a1 1 0 0 1-1.4 0L8 13.1l-4.3 4.3a.7.7 0 0 1-1-1L7 12 4.3 9.2a1 1 0 0 1 0-1.4l.7-.7a1 1 0 0 1 .8-.3l3 .3 2.4-2.4a1 1 0 0 1 .2-1.1l1.2-1.3Z" />
      </svg>
      Pinned
    </span>
  );
}

export function LockedBadge() {
  return (
    <span className={`${base} bg-zinc-100 text-zinc-800 ring-zinc-300 dark:bg-zinc-900 dark:text-zinc-200 dark:ring-zinc-700`}>
      <svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor" className="h-3.5 w-3.5">
        <path fillRule="evenodd" d="M10 2a4 4 0 0 0-4 4v2H5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V9a1 1 0 0 0-1-1h-1V6a4 4 0 0 0-4-4Zm2 6V6a2 2 0 1 0-4 0v2h4Z" clipRule="evenodd" />
      </svg>
      Locked
    </span>
  );
}
