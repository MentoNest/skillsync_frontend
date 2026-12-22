export type CommunityTab = "trending" | "latest" | "my-posts";

export type CommunityDiscussion = {
  id: string;
  author: string;
  title: string;
  /** Display timestamp, e.g. "2h ago". */
  timestamp: string;
  /** Category name, matching a CommunityCategory name. */
  category: string;
  likes: number;
  replies: number;
  trending?: boolean;
  mine?: boolean;
  excerpt?: string;
  tags?: string[];
};

export type CommunityCategory = {
  id: string;
  name: string;
};

export type CommunityEvent = {
  id: string;
  title: string;
  host: string;
  /** ISO 8601 date-time string. */
  startsAt: string;
  registrationCount: number;
};

export type CommunityFilters = {
  tab: CommunityTab;
  /** Selected category name, or null for all categories. */
  category: string | null;
  search: string;
};

export type CommunitySort = "recent" | "likes" | "replies";

export type CommunityState = {
  discussions: CommunityDiscussion[];
  categories: CommunityCategory[];
  events: CommunityEvent[];
  filters: CommunityFilters;
  sort: CommunitySort;
  isLoading: boolean;
  error: string | null;
};
