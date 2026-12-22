"use client";

import type { Ref } from "react";

type Props = {
  sentinelRef: Ref<HTMLDivElement>;
  hasMore: boolean;
  isLoading: boolean;
  itemCount: number;
  onLoadMore: () => void;
};

/**
 * Footer for infinite feeds: scroll sentinel, loading indicator, a keyboard /
 * no-JS-observer fallback button, and an end-of-feed message.
 */
export default function InfiniteFeedFooter({ sentinelRef, hasMore, isLoading, itemCount, onLoadMore }: Props) {
  return (
    <div className="mt-6 flex flex-col items-center gap-3">
      <div ref={sentinelRef} aria-hidden="true" className="h-px w-full" />
      {isLoading && (
        <p role="status" className="flex items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300">
          <span
            aria-hidden="true"
            className="h-4 w-4 rounded-full border-2 border-zinc-300 border-t-teal-700 motion-safe:animate-spin dark:border-zinc-700 dark:border-t-teal-300"
          />
          Loading more discussions…
        </p>
      )}
      {!isLoading && hasMore && (
        <button
          type="button"
          onClick={onLoadMore}
          className="inline-flex items-center rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-800 hover:bg-zinc-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900 dark:focus-visible:outline-teal-300"
        >
          Load more discussions
        </button>
      )}
      {!isLoading && !hasMore && itemCount > 0 && (
        <p role="status" className="text-sm text-zinc-700 dark:text-zinc-300">
          You&apos;ve reached the end of the feed.
        </p>
      )}
    </div>
  );
}
