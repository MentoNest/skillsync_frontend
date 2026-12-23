import type {
  CommunityDiscussion,
  CommunityDiscussionListResponse,
  CommunityDiscussionQueryParams,
  CommunityDiscussionUpdate,
} from "@/types/community";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001/api";

function buildErrorMessage(body: unknown, fallback: string): string {
  const message = (body as { message?: string | string[] } | null)?.message;
  if (Array.isArray(message)) return message.join(" ") || fallback;
  if (typeof message === "string" && message.trim().length > 0) return message;
  return fallback;
}

function buildQueryString(params: CommunityDiscussionQueryParams = {}): string {
  const searchParams = new URLSearchParams();
  if (params.page !== undefined) searchParams.set("page", String(params.page));
  if (params.limit !== undefined) searchParams.set("limit", String(params.limit));
  if (params.search?.trim()) searchParams.set("search", params.search.trim());
  if (params.tab) searchParams.set("tab", params.tab);
  if (params.sort) searchParams.set("sort", params.sort);
  if (params.order) searchParams.set("order", params.order);
  const categories = params.categories?.filter((c) => c.trim().length > 0) ?? [];
  for (const category of categories) searchParams.append("category", category);
  const query = searchParams.toString();
  return query ? `?${query}` : "";
}

function normalizeResponse(
  body: unknown,
  params: CommunityDiscussionQueryParams,
): CommunityDiscussionListResponse {
  const page = params.page ?? 1;
  const limit = params.limit ?? 10;

  if (Array.isArray(body)) {
    const data = body as CommunityDiscussion[];
    const total = data.length;
    return {
      data,
      meta: { page, limit, total, totalPages: Math.max(1, Math.ceil(total / limit)) },
    };
  }

  const record = (body ?? {}) as Record<string, unknown>;
  const rawList = Array.isArray(record.data)
    ? (record.data as CommunityDiscussion[])
    : Array.isArray(record.discussions)
      ? (record.discussions as CommunityDiscussion[])
      : Array.isArray(record.items)
        ? (record.items as CommunityDiscussion[])
        : [];

  const metaObj =
    record.meta && typeof record.meta === "object"
      ? (record.meta as Record<string, unknown>)
      : {};

  const resolvedTotal =
    typeof metaObj.total === "number" ? metaObj.total : typeof record.total === "number" ? record.total : rawList.length;
  const resolvedPage =
    typeof metaObj.page === "number" ? metaObj.page : typeof record.page === "number" ? record.page : page;
  const resolvedLimit =
    typeof metaObj.limit === "number" ? metaObj.limit : typeof record.limit === "number" ? record.limit : limit;
  const resolvedTotalPages =
    typeof metaObj.totalPages === "number"
      ? metaObj.totalPages
      : typeof record.totalPages === "number"
        ? record.totalPages
        : Math.max(1, Math.ceil(resolvedTotal / Math.max(1, resolvedLimit)));

  return {
    data: rawList,
    meta: {
      page: resolvedPage,
      limit: resolvedLimit,
      total: resolvedTotal,
      totalPages: resolvedTotalPages,
    },
  };
}

const CACHE_TTL_MS = 30_000;
const responseCache = new Map<string, { expires: number; value: CommunityDiscussionListResponse }>();

/** Clears cached discussion list responses (e.g. after creating a discussion). */
export function invalidateCommunityDiscussionsCache() {
  responseCache.clear();
}

/**
 * Cached wrapper: identical queries within CACHE_TTL_MS (e.g. paging back,
 * toggling a tab back and forth) reuse the previous response instead of
 * hitting the network again.
 */
export async function fetchCommunityDiscussions(
  params: CommunityDiscussionQueryParams = {},
  options?: { signal?: AbortSignal },
): Promise<CommunityDiscussionListResponse> {
  const query = buildQueryString(params);
  const cached = responseCache.get(query);
  if (cached && cached.expires > Date.now()) return cached.value;

  const value = await requestCommunityDiscussions(query, params, options);
  responseCache.set(query, { expires: Date.now() + CACHE_TTL_MS, value });
  return value;
}

async function requestCommunityDiscussions(
  query: string,
  params: CommunityDiscussionQueryParams,
  options?: { signal?: AbortSignal },
): Promise<CommunityDiscussionListResponse> {
  let response: Response;

  try {
    response = await fetch(`${API_URL}/community/discussions${query}`, {
      method: "GET",
      headers: { Accept: "application/json" },
      signal: options?.signal,
    });
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") throw error;
    throw new Error("Could not reach the server. Check your connection and try again.");
  }

  const body = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(buildErrorMessage(body, "Unable to load discussions right now. Please try again."));
  }

  return normalizeResponse(body, params);
}

export type CreateDiscussionPayload = {
  title: string;
  category: string;
  content: string;
  tags?: string[];
};

export async function createCommunityDiscussion(
  payload: CreateDiscussionPayload,
  options?: { accessToken?: string | null; signal?: AbortSignal },
): Promise<CommunityDiscussion> {
  let response: Response;

  try {
    response = await fetch(`${API_URL}/community/discussions`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        ...(options?.accessToken
          ? { Authorization: `Bearer ${options.accessToken}` }
          : {}),
      },
      body: JSON.stringify(payload),
      signal: options?.signal,
    });
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") throw error;
    throw new Error("Could not reach the server. Check your connection and try again.");
  }

  const body = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(buildErrorMessage(body, "Unable to create the discussion. Please try again."));
  }

  invalidateCommunityDiscussionsCache();
  return body as CommunityDiscussion;
}

export async function updateCommunityDiscussion(
  id: string,
  update: CommunityDiscussionUpdate,
  options?: { accessToken?: string | null; signal?: AbortSignal },
): Promise<void> {
  let response: Response;

  try {
    response = await fetch(`${API_URL}/community/discussions/${encodeURIComponent(id)}`, {
      method: "PATCH",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        ...(options?.accessToken
          ? { Authorization: `Bearer ${options.accessToken}` }
          : {}),
      },
      body: JSON.stringify(update),
      signal: options?.signal,
    });
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") throw error;
    throw new Error("Could not reach the server. Check your connection and try again.");
  }

  if (!response.ok) {
    const body = await response.json().catch(() => null);
    throw new Error(buildErrorMessage(body, "Unable to update the discussion. Please try again."));
  }
}
