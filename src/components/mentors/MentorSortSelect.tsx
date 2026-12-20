"use client";

import type { MentorSortOption, MentorSortOrder } from "@/types/mentor";
import { MENTOR_SORT_OPTIONS } from "@/lib/mentors";

type MentorSortSelectProps = {
  sort: MentorSortOption;
  order: MentorSortOrder;
  onSortChange: (sort: MentorSortOption) => void;
  onOrderToggle: () => void;
  disabled?: boolean;
};

export default function MentorSortSelect({
  sort,
  order,
  onSortChange,
  onOrderToggle,
  disabled = false,
}: MentorSortSelectProps) {
  const currentOption = MENTOR_SORT_OPTIONS.find((opt) => opt.value === sort);

  return (
    <div className="flex items-center gap-2">
      <label
        htmlFor="mentor-sort"
        className="shrink-0 text-sm font-medium text-zinc-700 dark:text-zinc-300"
      >
        Sort by
      </label>
      <select
        id="mentor-sort"
        value={sort}
        disabled={disabled}
        onChange={(event) =>
          onSortChange(event.target.value as MentorSortOption)
        }
        className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm font-medium text-zinc-900 shadow-xs transition-colors hover:border-zinc-300 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20 disabled:cursor-not-allowed disabled:opacity-60 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:hover:border-zinc-700"
      >
        {MENTOR_SORT_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <button
        type="button"
        disabled={disabled}
        onClick={onOrderToggle}
        aria-label={`Sort ${currentOption?.label ?? sort} ${
          order === "asc" ? "ascending" : "descending"
        }. Click to toggle sort direction.`}
        title={order === "asc" ? "Ascending" : "Descending"}
        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 shadow-xs transition-colors hover:border-zinc-300 hover:bg-zinc-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 disabled:cursor-not-allowed disabled:opacity-60 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-900"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.75}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`h-4 w-4 transition-transform ${
            order === "asc" ? "rotate-180" : ""
          }`}
        >
          <path d="M10 4v12" />
          <path d="m5 11 5 5 5-5" />
        </svg>
      </button>
    </div>
  );
}
