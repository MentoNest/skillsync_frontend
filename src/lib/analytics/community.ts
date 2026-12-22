export type CommunityAnalyticsEvent =
  | { name: "community_discussion_create"; discussionId: string; category: string; tagCount: number }
  | { name: "community_discussion_view"; discussionId: string; category?: string }
  | { name: "community_discussion_like"; discussionId: string; liked: boolean }
  | { name: "community_discussion_reply"; discussionId: string; length: number }
  | { name: "community_discussion_share"; discussionId: string; method: "native" | "clipboard" }
  | { name: "community_discussion_bookmark"; discussionId: string; bookmarked: boolean }
  | { name: "community_event_register"; eventId: string; eventTitle: string };

export type CommunityAnalyticsPayload = CommunityAnalyticsEvent & {
  ts: string;
  category: "community";
};

/** Views are de-duplicated per page session so re-renders don't inflate counts. */
const viewedDiscussionIds = new Set<string>();

export function trackCommunityEvent(event: CommunityAnalyticsEvent) {
  // Centralized sink: swap with a real analytics provider later.
  if (typeof window === "undefined") return;

  if (event.name === "community_discussion_view") {
    if (viewedDiscussionIds.has(event.discussionId)) return;
    viewedDiscussionIds.add(event.discussionId);
  }

  const payload: CommunityAnalyticsPayload = {
    ...event,
    ts: new Date().toISOString(),
    category: "community",
  };
  window.dispatchEvent(new CustomEvent("skillsync:analytics", { detail: payload }));
  if (process.env.NODE_ENV !== "production") {
    // eslint-disable-next-line no-console
    console.debug("[analytics]", payload);
  }
}
