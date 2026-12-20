import type {
  Mentor,
  MentorListResponse,
  MentorQueryParams,
} from "@/types/mentor";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001/api";

function buildErrorMessage(body: unknown, fallback: string): string {
  const message = (body as { message?: string | string[] } | null)?.message;
  if (Array.isArray(message)) {
    return message.join(" ") || fallback;
  }
  if (typeof message === "string" && message.trim().length > 0) {
    return message;
  }
  return fallback;
}

function buildMentorQueryString(params: MentorQueryParams = {}): string {
  const searchParams = new URLSearchParams();

  if (params.page !== undefined) searchParams.set("page", String(params.page));
  if (params.limit !== undefined)
    searchParams.set("limit", String(params.limit));
  if (params.search?.trim()) searchParams.set("search", params.search.trim());
  if (params.industry?.trim())
    searchParams.set("industry", params.industry.trim());
  if (params.experienceLevel)
    searchParams.set("experienceLevel", params.experienceLevel);
  if (params.availability)
    searchParams.set("availability", params.availability);
  if (params.skill?.trim()) searchParams.set("skill", params.skill.trim());
  if (params.sort) searchParams.set("sort", params.sort);
  if (params.order) searchParams.set("order", params.order);

  const query = searchParams.toString();
  return query ? `?${query}` : "";
}

function normalizeMentorListResponse(
  body: unknown,
  params: MentorQueryParams,
): MentorListResponse {
  const page = params.page ?? 1;
  const limit = params.limit ?? 9;

  if (Array.isArray(body)) {
    const data = body as Mentor[];
    const total = data.length;
    return {
      data,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.max(1, Math.ceil(total / limit)),
      },
    };
  }

  const record = (body ?? {}) as Record<string, unknown>;
  const rawList = Array.isArray(record.data)
    ? (record.data as Mentor[])
    : Array.isArray(record.mentors)
      ? (record.mentors as Mentor[])
      : Array.isArray(record.items)
        ? (record.items as Mentor[])
        : [];

  const metaObj =
    record.meta && typeof record.meta === "object"
      ? (record.meta as Record<string, unknown>)
      : {};

  const resolvedTotal =
    typeof metaObj.total === "number"
      ? metaObj.total
      : typeof record.total === "number"
        ? record.total
        : rawList.length;

  const resolvedPage =
    typeof metaObj.page === "number"
      ? metaObj.page
      : typeof record.page === "number"
        ? record.page
        : page;

  const resolvedLimit =
    typeof metaObj.limit === "number"
      ? metaObj.limit
      : typeof record.limit === "number"
        ? record.limit
        : limit;

  const resolvedTotalPages =
    typeof metaObj.totalPages === "number"
      ? metaObj.totalPages
      : typeof record.totalPages === "number"
        ? record.totalPages
        : Math.max(1, Math.ceil(resolvedTotal / resolvedLimit));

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

export async function fetchMentors(
  params: MentorQueryParams = {},
  options?: { signal?: AbortSignal },
): Promise<MentorListResponse> {
  const query = buildMentorQueryString(params);
  let response: Response;

  try {
    response = await fetch(`${API_URL}/mentors${query}`, {
      method: "GET",
      headers: { Accept: "application/json" },
      signal: options?.signal,
    });
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") {
      throw error;
    }
    throw new Error(
      "Could not reach the server. Check your connection and try again.",
    );
  }

  const body = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(
      buildErrorMessage(
        body,
        "Unable to load mentors right now. Please try again.",
      ),
    );
  }

  return normalizeMentorListResponse(body, params);
}

export async function fetchMentorById(
  id: string,
  options?: { signal?: AbortSignal },
): Promise<Mentor | null> {
  let response: Response;

  try {
    response = await fetch(`${API_URL}/mentors/${encodeURIComponent(id)}`, {
      method: "GET",
      headers: { Accept: "application/json" },
      signal: options?.signal,
    });
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") {
      throw error;
    }
    throw new Error(
      "Could not reach the server. Check your connection and try again.",
    );
  }

  if (response.status === 404) {
    return null;
  }

  const body = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(
      buildErrorMessage(
        body,
        "Unable to load mentor profile right now. Please try again.",
      ),
    );
  }

  if (
    body &&
    typeof body === "object" &&
    "data" in body &&
    (body as { data?: unknown }).data
  ) {
    return (body as { data: Mentor }).data;
  }

  return body as Mentor;
}
