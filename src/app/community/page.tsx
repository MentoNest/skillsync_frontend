"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth/useAuth";

export default function CommunityPage() {
  const { status, user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") router.replace("/login");
  }, [status, router]);

  if (status !== "authenticated") {
    return <main className="mx-auto w-full max-w-6xl px-6 py-16"><p role="status" className="text-sm text-zinc-600 dark:text-zinc-400">Checking access?</p></main>;
  }

  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-16">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-700 dark:text-teal-300">Dashboard</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">Community</h1>
      <p className="mt-3 text-zinc-600 dark:text-zinc-400">Welcome{user?.name ? `, ${user.name}` : ""}. Community discussions are coming soon.</p>
      <div className="mt-8 rounded-2xl border border-dashed border-zinc-300 bg-white p-8 text-sm text-zinc-600 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-400">
        Placeholder community feed. Authenticated route is active.
      </div>
    </main>
  );
}
