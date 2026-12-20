"use client";

import { useEffect, useState } from "react";
import { BOOKMARKS_EVENT, readBookmarkedMentorIds, toggleBookmarkedMentor } from "@/lib/mentors/bookmarks";

type Props = {
  mentorId: string;
  mentorName: string;
  className?: string;
};

export default function BookmarkButton({ mentorId, mentorName, className = "" }: Props) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const sync = () => setSaved(readBookmarkedMentorIds().includes(mentorId));
    sync();
    window.addEventListener("storage", sync);
    window.addEventListener(BOOKMARKS_EVENT, sync as EventListener);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener(BOOKMARKS_EVENT, sync as EventListener);
    };
  }, [mentorId]);

  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={saved ? `Remove ${mentorName} from saved mentors` : `Save ${mentorName}`}
      onClick={() => {
        const next = toggleBookmarkedMentor(mentorId);
        setSaved(next.includes(mentorId));
      }}
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${
        saved
          ? "border-teal-700 bg-teal-50 text-teal-800 dark:border-teal-400 dark:bg-teal-950/40 dark:text-teal-200"
          : "border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
      } ${className}`}
    >
      <svg aria-hidden="true" viewBox="0 0 20 20" fill={saved ? "currentColor" : "none"} stroke="currentColor" className="h-4 w-4">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M5 3.5h10v13l-5-3-5 3v-13Z" />
      </svg>
      {saved ? "Saved" : "Save"}
    </button>
  );
}
