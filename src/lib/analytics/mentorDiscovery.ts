export type MentorDiscoveryEvent =
  | { name: "mentor_search"; query: string }
  | { name: "mentor_filter_change"; filter: "industry" | "expertise" | "experience"; values: string[] }
  | { name: "mentor_sort_change"; sort: string; order?: string }
  | { name: "mentor_profile_click"; mentorId: string; mentorName: string }
  | { name: "mentor_bookmark_toggle"; mentorId: string; saved: boolean }
  | { name: "mentor_compare_toggle"; mentorId: string; selected: boolean }
  | { name: "mentor_compare_open"; mentorIds: string[] };

export function trackMentorDiscoveryEvent(event: MentorDiscoveryEvent) {
  // Centralized placeholder sink: swap with real analytics provider later.
  if (typeof window === "undefined") return;
  const payload = { ...event, ts: new Date().toISOString(), category: "mentor_discovery" as const };
  window.dispatchEvent(new CustomEvent("skillsync:analytics", { detail: payload }));
  if (process.env.NODE_ENV !== "production") {
    // eslint-disable-next-line no-console
    console.debug("[analytics]", payload);
  }
}
