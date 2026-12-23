"use client";

import { useId } from "react";
import type { DiscussionSortOption } from "@/lib/community/sortDiscussions";

export const DISCUSSION_SORT_OPTIONS: readonly {
  value: DiscussionSortOption;
  label: string;
}[] = [
  { value: "trending", label: "Trending" },
  { value: "latest", label: "Latest" },
  { value: "most-replies", label: "Most Replies" },
  { value: "most-liked", label: "Most Liked" },
];

type Props = {
  value: DiscussionSortOption;
  onChange: (sort: DiscussionSortOption) => void;
  label?: string;
  className?: string;
};

export default function DiscussionSortControl({
  value,
  onChange,
  label = "Sort by",
  className = "",
}: Props) {
  const selectId = useId();

  return (
    <div className={`flex items-center gap-2.5 ${className}`.trim()}>
      <label
        htmlFor={selectId}
        className="text-sm font-medium text-zinc-700 dark:text-zinc-300"
      >
        {label}
      </label>
      <select
        id={selectId}
        value={value}
        onChange={(event) => onChange(event.target.value as DiscussionSortOption)}
        className="rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-sm font-medium text-zinc-900 focus:border-teal-700 focus:outline-2 focus:outline-offset-1 focus:outline-teal-700 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:focus:border-teal-400 dark:focus:outline-teal-300"
      >
        {DISCUSSION_SORT_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
