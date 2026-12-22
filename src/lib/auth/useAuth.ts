"use client";

import { useSyncExternalStore } from "react";
import {
  getSession,
  setSession,
  subscribeToSession,
  type Session,
} from "@/lib/auth/session";

export type AuthStatus = "loading" | "authenticated" | "unauthenticated";

// `undefined` marks the server render and hydration, before storage is readable.
const getServerSnapshot = (): Session | null | undefined => undefined;

export function useAuth() {
  const session = useSyncExternalStore<Session | null | undefined>(
    subscribeToSession,
    getSession,
    getServerSnapshot,
  );
  const status: AuthStatus =
    session === undefined
      ? "loading"
      : session
        ? "authenticated"
        : "unauthenticated";

  return {
    status,
    user: session?.user ?? null,
    accessToken: session?.accessToken ?? null,
    logout: () => setSession(null),
  };
}
