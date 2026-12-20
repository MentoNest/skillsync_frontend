"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import MentorCard from "@/components/mentors/MentorCard";
import { MentorCardSkeletonGrid } from "@/components/mentors/MentorCardSkeleton";
import { mentors } from "@/lib/mentors";
import { BOOKMARKS_EVENT, readBookmarkedMentorIds } from "@/lib/mentors/bookmarks";
import { useAuth } from "@/lib/auth/useAuth";

export default function SavedMentorsPage() {
  const { status } = useAuth();
  const [ids, setIds] = useState<string[]>([]);
  const [hasLoadedBookmarks, setHasLoadedBookmarks] = useState(false);

  useEffect(() => {
    const sync = () => {
      setIds(readBookmarkedMentorIds());
      setHasLoadedBookmarks(true);
    };
    sync();
    window.addEventListener("storage", sync);
    window.addEventListener(BOOKMARKS_EVENT, sync as EventListener);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener(BOOKMARKS_EVENT, sync as EventListener);
    };
  }, []);

  const savedMentors = useMemo(() => mentors.filter((m) => ids.includes(m.id)), [ids]);
  const isLoading = status === "loading" || !hasLoadedBookmarks;

  return (
    <main className="min-h-screen bg-zinc-50 px-6 py-16 dark:bg-black sm:py-20">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8">
        <header className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-700 dark:text-teal-300">Dashboard</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl dark:text-zinc-50">Saved mentors</h1>
          <p className="mt-4 text-base leading-7 text-zinc-600 dark:text-zinc-400">Mentors you bookmarked for quick access.</p>
        </header>

        {isLoading ? (
          <MentorCardSkeletonGrid
            count={3}
            columnsClassName="grid-cols-1 md:grid-cols-2 xl:grid-cols-3"
            label="Loading saved mentors"
          />
        ) : savedMentors.length > 0 ? (
          <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3" aria-label="Saved mentors">
            {savedMentors.map((mentor) => (
              <li key={mentor.id}>
                <MentorCard mentor={mentor} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="rounded-2xl border border-dashed border-zinc-300 bg-white p-10 text-center dark:border-zinc-700 dark:bg-zinc-950">
            <h2 className="text-lg font-semibold text-zinc-950 dark:text-zinc-50">No saved mentors yet</h2>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">Bookmark mentors from the marketplace to keep them here.</p>
            <Link href="/mentors" className="mt-5 inline-flex items-center justify-center rounded-full bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 dark:bg-teal-500 dark:text-zinc-950 dark:hover:bg-teal-400">
              Browse mentors
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}
