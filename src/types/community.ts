export type CommunityDiscussionTab = "trending" | "latest" | "my-posts";

export type CommunityDiscussionSort = "latest" | "top" | "trending";

export type CommunityDiscussionOrder = "asc" | "desc";

export interface CommunityDiscussionAuthor {
  name: string;
  avatarSrc?: string | null;
}

export interface CommunityDiscussion {
  id: string;
  title: string;
  href?: string;
  excerpt?: string;
  author: CommunityDiscussionAuthor | string;
  timestamp?: string;
  createdAt?: string;
  category: string;
  likes: number;
  replies: number;
  isTrending?: boolean;
  trending?: boolean;
  mine?: boolean;
}

export interface CommunityDiscussionQueryParams {
  page?: number;
  limit?: number;
  search?: string;
  categories?: string[];
  tab?: CommunityDiscussionTab;
  sort?: CommunityDiscussionSort;
  order?: CommunityDiscussionOrder;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface CommunityDiscussionListResponse {
  data: CommunityDiscussion[];
  meta: PaginationMeta;
}
