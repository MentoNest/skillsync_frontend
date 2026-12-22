"use client";

import type { Ref } from "react";
import LoadMoreDiscussionsButton from "./LoadMoreDiscussionsButton";

type Props = {
  sentinelRef: Ref<HTMLDivElement>;
  hasMore: boolean;
  isLoading: boolean;
  itemCount: number;
  onLoadMore: () => void;
  disabled?: boolean;
};

/**
 * Footer for infinite feeds: scroll sentinel and reusable load-more control
 * with loading, disabled, and end-of-results states.
 */
export default function InfiniteFeedFooter({
  sentinelRef,
  hasMore,
  isLoading,
  itemCount,
  onLoadMore,
  disabled = false,
}: Props) {
  return (
    <div className="mt-6 flex flex-col items-center gap-3">
      <div ref={sentinelRef} aria-hidden="true" className="h-px w-full" />
      <LoadMoreDiscussionsButton
        hasMore={hasMore}
        isLoading={isLoading}
        disabled={disabled}
        itemCount={itemCount}
        onLoadMore={onLoadMore}
      />
    </div>
  );
}
