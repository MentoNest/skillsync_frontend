export type Role = "mentor" | "mentee" | "admin";

export type User = {
  id: string;
  name: string;
  email: string;
  role: Role;
};

export type Session = { accessToken: string; user: User };

export const roleHome: Record<Role, string> = {
  mentor: "/mentor",
  mentee: "/mentee",
  admin: "/admin",
};

const STORAGE_KEY = "skillsync.session";

export function toSession(value: unknown): Session | null {
  const candidate = value as Partial<Session> | null;
  const role = String(candidate?.user?.role ?? "").toLowerCase();
  if (!candidate?.accessToken || !candidate.user || !Object.hasOwn(roleHome, role)) {
    return null;
  }
  return {
    accessToken: candidate.accessToken,
    user: { ...candidate.user, role: role as Role },
  };
}

const listeners = new Set<() => void>();
let cachedRaw: string | null = null;
let cachedSession: Session | null = null;

export function getSession(): Session | null {
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    try {
      cachedSession = raw ? toSession(JSON.parse(raw)) : null;
    } catch {
      cachedSession = null;
    }
  }
  return cachedSession;
}

export function setSession(session: Session | null) {
  if (session) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
  } else {
    window.localStorage.removeItem(STORAGE_KEY);
  }
  listeners.forEach((listener) => listener());
}

export function subscribeToSession(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}
