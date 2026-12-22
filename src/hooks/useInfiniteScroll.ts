"use client";

import { useEffect, useRef } from "react";

type Options = {
  /** Whether more results exist. */
  hasMore: boolean;
  /** Whether a load is currently in progress (prevents duplicate triggers). */
  isLoading: boolean;
  /** Called when the sentinel scrolls into view. */
  onLoadMore: () => void;
  /** Start loading this far before the sentinel is visible. */
  rootMargin?: string;
};

/**
 * Returns a ref for a sentinel element placed after the last item. When it
 * nears the viewport, `onLoadMore` fires once per load cycle.
 */
export function useInfiniteScroll<T extends Element = HTMLDivElement>({
  hasMore,
  isLoading,
  onLoadMore,
  rootMargin = "200px",
}: Options) {
  const sentinelRef = useRef<T | null>(null);
  const onLoadMoreRef = useRef(onLoadMore);

  useEffect(() => {
    onLoadMoreRef.current = onLoadMore;
  }, [onLoadMore]);

  useEffect(() => {
    const node = sentinelRef.current;
    if (!node || !hasMore || isLoading || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          onLoadMoreRef.current();
        }
      },
      { rootMargin },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [hasMore, isLoading, rootMargin]);

  return sentinelRef;
}

/** Appends `next` to `prev`, skipping any item whose id is already present. */
export function mergeUniqueById<T extends { id: string }>(prev: T[], next: T[]): T[] {
  const seen = new Set(prev.map((item) => item.id));
  const merged = [...prev];
  for (const item of next) {
    if (seen.has(item.id)) continue;
    seen.add(item.id);
    merged.push(item);
  }
  return merged;
}
