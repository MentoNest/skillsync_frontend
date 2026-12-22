"use client";

import { useCallback, useSyncExternalStore } from "react";

export type ReportReason = "spam" | "harassment" | "off-topic" | "misinformation" | "other";
export type ReportStatus = "pending" | "in-review" | "resolved" | "dismissed";
export type ReportResolution = "no-action" | "content-removed" | "user-warned" | "discussion-locked";

export type CommunityReport = {
  id: string;
  discussionId: string;
  discussionTitle: string;
  /** Present when the report targets a reply rather than the discussion itself. */
  commentId?: string;
  excerpt: string;
  reason: ReportReason;
  details?: string;
  reportedBy: string;
  reportedAt: string;
  status: ReportStatus;
  reviewer?: string;
  resolution?: ReportResolution;
  resolutionNote?: string;
  updatedAt?: string;
};

export type ModerationState = {
  pinnedIds: string[];
  lockedIds: string[];
  reports: CommunityReport[];
};

export const REPORT_STATUS_LABELS: Record<ReportStatus, string> = {
  pending: "Pending",
  "in-review": "In review",
  resolved: "Resolved",
  dismissed: "Dismissed",
};

export const REPORT_REASON_LABELS: Record<ReportReason, string> = {
  spam: "Spam",
  harassment: "Harassment",
  "off-topic": "Off-topic",
  misinformation: "Misinformation",
  other: "Other",
};

export const REPORT_RESOLUTION_LABELS: Record<ReportResolution, string> = {
  "no-action": "No action needed",
  "content-removed": "Content removed",
  "user-warned": "User warned",
  "discussion-locked": "Discussion locked",
};

const SAMPLE_REPORTS: CommunityReport[] = [
  {
    id: "r-1",
    discussionId: "2",
    discussionTitle: "Best resources for system design practice",
    commentId: "2-3",
    excerpt: "Check out my paid course at totally-legit-link.example, 90% off today only!!!",
    reason: "spam",
    details: "Same link posted in several threads.",
    reportedBy: "Jordan Rivera",
    reportedAt: "2026-12-21T18:20:00Z",
    status: "pending",
  },
  {
    id: "r-2",
    discussionId: "1",
    discussionTitle: "How do you structure your first mentorship session?",
    excerpt: "Honestly if you need to ask this you shouldn't be mentoring anyone.",
    reason: "harassment",
    reportedBy: "Maya Chen",
    reportedAt: "2026-12-22T07:05:00Z",
    status: "pending",
  },
  {
    id: "r-3",
    discussionId: "3",
    discussionTitle: "Sharing my career transition roadmap",
    excerpt: "Does anyone know a good pizza place downtown?",
    reason: "off-topic",
    reportedBy: "Aisha Patel",
    reportedAt: "2026-12-20T11:40:00Z",
    status: "resolved",
    reviewer: "Moderator",
    resolution: "content-removed",
    resolutionNote: "Removed off-topic reply.",
    updatedAt: "2026-12-20T13:00:00Z",
  },
];

const INITIAL_STATE: ModerationState = { pinnedIds: ["1"], lockedIds: [], reports: SAMPLE_REPORTS };

// Placeholder persistence until moderation endpoints exist: localStorage keeps
// admin actions visible on the community pages in the same browser.
const STORAGE_KEY = "skillsync:community-moderation";
const listeners = new Set<() => void>();
let cache: ModerationState | null = null;

function read(): ModerationState {
  if (cache) return cache;
  if (typeof window === "undefined") return INITIAL_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    cache = raw ? { ...INITIAL_STATE, ...(JSON.parse(raw) as Partial<ModerationState>) } : INITIAL_STATE;
  } catch {
    cache = INITIAL_STATE;
  }
  return cache;
}

function write(next: ModerationState) {
  cache = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Storage full or unavailable: keep in-memory state.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEY) return;
    cache = null;
    listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function toggle(list: string[], id: string, on: boolean) {
  const has = list.includes(id);
  if (on && !has) return [...list, id];
  if (!on && has) return list.filter((x) => x !== id);
  return list;
}

export function useModeration() {
  const state = useSyncExternalStore(subscribe, read, () => INITIAL_STATE);

  const setPinned = useCallback((discussionId: string, pinned: boolean) => {
    const current = read();
    write({ ...current, pinnedIds: toggle(current.pinnedIds, discussionId, pinned) });
  }, []);

  const setLocked = useCallback((discussionId: string, locked: boolean) => {
    const current = read();
    write({ ...current, lockedIds: toggle(current.lockedIds, discussionId, locked) });
  }, []);

  const updateReport = useCallback((reportId: string, patch: Partial<CommunityReport>) => {
    const current = read();
    write({
      ...current,
      reports: current.reports.map((r) =>
        r.id === reportId ? { ...r, ...patch, updatedAt: new Date().toISOString() } : r,
      ),
    });
  }, []);

  return { state, setPinned, setLocked, updateReport };
}

/** Pinned discussions first (in pin order), then the rest in their original order. */
export function sortPinnedFirst<T extends { id: string }>(items: T[], pinnedIds: string[]): T[] {
  if (pinnedIds.length === 0) return items;
  const rank = new Map(pinnedIds.map((id, i) => [id, i]));
  return [...items].sort((a, b) => {
    const ra = rank.get(a.id);
    const rb = rank.get(b.id);
    if (ra === undefined && rb === undefined) return 0;
    if (ra === undefined) return 1;
    if (rb === undefined) return -1;
    return ra - rb;
  });
}
