export const BOOKMARKS_STORAGE_KEY = "skillsync:bookmarked-mentors";
export const BOOKMARKS_EVENT = "skillsync:bookmarks-changed";

export function readBookmarkedMentorIds(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(BOOKMARKS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((v): v is string => typeof v === "string") : [];
  } catch {
    return [];
  }
}

export function writeBookmarkedMentorIds(ids: string[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(BOOKMARKS_STORAGE_KEY, JSON.stringify([...new Set(ids)]));
  window.dispatchEvent(new CustomEvent(BOOKMARKS_EVENT));
}

export function toggleBookmarkedMentor(id: string): string[] {
  const current = readBookmarkedMentorIds();
  const next = current.includes(id) ? current.filter((x) => x !== id) : [...current, id];
  writeBookmarkedMentorIds(next);
  return next;
}

export function isMentorBookmarked(id: string): boolean {
  return readBookmarkedMentorIds().includes(id);
}
