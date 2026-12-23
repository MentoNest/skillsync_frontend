"use client";

import type { ButtonHTMLAttributes } from "react";

export type LoadMoreDiscussionsButtonProps = {
  hasMore: boolean;
  isLoading?: boolean;
  disabled?: boolean;
  itemCount?: number;
  onLoadMore: () => void;
  label?: string;
  loadingLabel?: string;
  endLabel?: string;
  className?: string;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onClick" | "disabled" | "type">;

/**
 * Reusable load-more control for discussion feeds supporting loading,
 * disabled, and end-of-results states.
 */
export default function LoadMoreDiscussionsButton({
  hasMore,
  isLoading = false,
  disabled = false,
  itemCount,
  onLoadMore,
  label = "Load more discussions",
  loadingLabel = "Loading more discussions…",
  endLabel = "You've reached the end of the feed.",
  className = "",
  ...buttonProps
}: LoadMoreDiscussionsButtonProps) {
  if (!isLoading && !hasMore) {
    if (itemCount === 0) return null;
    return (
      <p role="status" className="text-sm text-zinc-700 dark:text-zinc-300">
        {endLabel}
      </p>
    );
  }

  const isDisabled = isLoading || disabled;

  return (
    <button
      type="button"
      onClick={onLoadMore}
      disabled={isDisabled}
      aria-busy={isLoading || undefined}
      className={`inline-flex items-center justify-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-800 transition-colors hover:bg-zinc-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 disabled:cursor-not-allowed disabled:opacity-60 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900 dark:focus-visible:outline-teal-300 ${className}`.trim()}
      {...buttonProps}
    >
      {isLoading && (
        <span
          aria-hidden="true"
          className="h-4 w-4 rounded-full border-2 border-zinc-300 border-t-teal-700 motion-safe:animate-spin dark:border-zinc-700 dark:border-t-teal-300"
        />
      )}
      <span>{isLoading ? loadingLabel : label}</span>
    </button>
  );
}
