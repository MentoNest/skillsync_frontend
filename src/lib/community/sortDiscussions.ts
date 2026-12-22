import type { CommunityDiscussion } from "../../types/community";

export type DiscussionSortOption =
  | "trending"
  | "latest"
  | "most-replies"
  | "most-liked";

type SortableDiscussion = {
  likes: number;
  replies: number;
  trending?: boolean;
  isTrending?: boolean;
  dateTime?: string;
  createdAt?: string;
};

function parseTimestamp(item: SortableDiscussion): number {
  const raw = item.dateTime ?? item.createdAt;
  if (!raw) return 0;
  const ms = Date.parse(raw);
  return Number.isNaN(ms) ? 0 : ms;
}

function trendingScore(item: SortableDiscussion): number {
  const flagged = item.trending ?? item.isTrending ? 1_000_000 : 0;
  return flagged + item.likes + item.replies * 2;
}

/**
 * Returns a new array of discussions sorted by the selected option without
 * mutating the input array. Preserves relative order on ties.
 */
export function sortDiscussions<T extends SortableDiscussion>(
  discussions: readonly T[],
  sort: DiscussionSortOption | "recent" | "likes" | "replies",
): T[] {
  const copy = [...discussions];

  switch (sort) {
    case "trending":
      return copy.sort((a, b) => trendingScore(b) - trendingScore(a));
    case "latest":
      return copy.sort((a, b) => parseTimestamp(b) - parseTimestamp(a));
    case "most-replies":
    case "replies":
      return copy.sort((a, b) => b.replies - a.replies);
    case "most-liked":
    case "likes":
      return copy.sort((a, b) => b.likes - a.likes);
    case "recent":
    default:
      return copy;
  }
}

export type { CommunityDiscussion };
