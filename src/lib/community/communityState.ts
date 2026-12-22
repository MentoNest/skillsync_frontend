import type {
  CommunityCategory,
  CommunityDiscussion,
  CommunityEvent,
  CommunityFilters,
  CommunitySort,
  CommunityState,
} from "../../types/community";

export const initialCommunityState: CommunityState = {
  discussions: [],
  categories: [],
  events: [],
  filters: { tab: "trending", category: null, search: "" },
  sort: "recent",
  isLoading: false,
  error: null,
};

export type CommunityAction =
  | { type: "set-discussions"; discussions: CommunityDiscussion[] }
  | { type: "add-discussion"; discussion: CommunityDiscussion }
  | { type: "set-categories"; categories: CommunityCategory[] }
  | { type: "set-events"; events: CommunityEvent[] }
  | { type: "set-filter"; filters: Partial<CommunityFilters> }
  | { type: "set-sort"; sort: CommunitySort }
  | { type: "set-loading"; isLoading: boolean }
  | { type: "set-error"; error: string | null }
  /** Resets to the given state, or to initialCommunityState when omitted. */
  | { type: "reset"; state?: CommunityState };

export function communityReducer(
  state: CommunityState,
  action: CommunityAction,
): CommunityState {
  switch (action.type) {
    case "set-discussions":
      return { ...state, discussions: action.discussions };
    case "add-discussion":
      // New discussions are the most recent, so they go first.
      return { ...state, discussions: [action.discussion, ...state.discussions] };
    case "set-categories":
      return { ...state, categories: action.categories };
    case "set-events":
      return { ...state, events: action.events };
    case "set-filter":
      return { ...state, filters: { ...state.filters, ...action.filters } };
    case "set-sort":
      return { ...state, sort: action.sort };
    case "set-loading":
      return { ...state, isLoading: action.isLoading };
    case "set-error":
      return { ...state, error: action.error };
    case "reset":
      return action.state ?? initialCommunityState;
  }
}

function matchesSearch(discussion: CommunityDiscussion, search: string): boolean {
  const query = search.trim().toLowerCase();
  if (!query) return true;
  const authorName =
    typeof discussion.author === "string"
      ? discussion.author
      : discussion.author.name;
  const haystacks = [
    discussion.title,
    authorName,
    discussion.category,
    discussion.excerpt ?? "",
    ...(discussion.tags ?? []),
  ];
  return haystacks.some((text) => text.toLowerCase().includes(query));
}

/**
 * Discussions visible under the current tab, category, and search filters,
 * ordered by the current sort. "recent" keeps the stored order (newest
 * first); "likes" and "replies" sort descending, keeping stored order on
 * ties. Never mutates state.
 */
export function selectVisibleDiscussions(
  state: CommunityState,
): CommunityDiscussion[] {
  const { tab, category, search } = state.filters;

  const visible = state.discussions.filter((discussion) => {
    if (tab === "trending" && !discussion.trending) return false;
    if (tab === "my-posts" && !discussion.mine) return false;
    if (category !== null && discussion.category !== category) return false;
    return matchesSearch(discussion, search);
  });

  if (state.sort === "likes" || state.sort === "most-liked") {
    return [...visible].sort((a, b) => b.likes - a.likes);
  }
  if (state.sort === "replies" || state.sort === "most-replies") {
    return [...visible].sort((a, b) => b.replies - a.replies);
  }
  if (state.sort === "trending") {
    return [...visible].sort((a, b) => {
      const aScore = (a.trending ?? a.isTrending ? 1_000_000 : 0) + a.likes + a.replies * 2;
      const bScore = (b.trending ?? b.isTrending ? 1_000_000 : 0) + b.likes + b.replies * 2;
      return bScore - aScore;
    });
  }
  if (state.sort === "latest") {
    return [...visible].sort((a, b) => {
      const aMs = a.createdAt ? Date.parse(a.createdAt) || 0 : 0;
      const bMs = b.createdAt ? Date.parse(b.createdAt) || 0 : 0;
      return bMs - aMs;
    });
  }
  return visible;
}
