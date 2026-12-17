"use client";

import ProtectedRoute from "@/components/auth/ProtectedRoute";
import type { Role } from "@/lib/auth/session";
import { useAuth } from "@/lib/auth/useAuth";

function Welcome({ title }: { title: string }) {
  const { user } = useAuth();
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
      <p className="mt-3 text-zinc-600 dark:text-zinc-400">
        Signed in as {user?.name ?? user?.email}.
      </p>
    </main>
  );
}

export default function Dashboard({ role, title }: { role: Role; title: string }) {
  return (
    <ProtectedRoute role={role}>
      <Welcome title={title} />
    </ProtectedRoute>
  );
}
