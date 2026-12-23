export type CommunityTab = "trending" | "latest" | "my-posts";

export type CommunityDiscussion = {
  id: string;
  author:
    | string
    | { id?: string; name: string; avatarSrc?: string | null };
  authorId?: string;
  title: string;
  /** Display timestamp, e.g. "2h ago". */
  timestamp?: string;
  createdAt?: string;
  /** Category name, matching a CommunityCategory name. */
  category: string;
  likes: number;
  replies: number;
  trending?: boolean;
  isTrending?: boolean;
  mine?: boolean;
  excerpt?: string;
  tags?: string[];
  href?: string;
};

export type CommunityDiscussionSort =
  | "latest"
  | "top"
  | "trending"
  | "most-replies"
  | "most-liked";

export type CommunityDiscussionQueryParams = {
  page?: number;
  limit?: number;
  search?: string;
  tab?: CommunityTab;
  sort?: CommunityDiscussionSort;
  order?: "asc" | "desc";
  categories?: string[];
};

export type PaginationMeta = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

export type CommunityDiscussionListResponse = {
  data: CommunityDiscussion[];
  meta: PaginationMeta;
};

export type CommunityDiscussionUpdate = {
  title: string;
  excerpt: string;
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

export type CommunitySort =
  | "trending"
  | "latest"
  | "most-replies"
  | "most-liked"
  | "recent"
  | "likes"
  | "replies";

export type CommunityState = {
  discussions: CommunityDiscussion[];
  categories: CommunityCategory[];
  events: CommunityEvent[];
  filters: CommunityFilters;
  sort: CommunitySort;
  isLoading: boolean;
  error: string | null;
};
