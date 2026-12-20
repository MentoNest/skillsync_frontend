"use client";

import { useMemo, useState } from "react";
import type { Mentor } from "@/lib/mentors";
import HourlyRateFilter, {
  type HourlyRateRange,
} from "@/components/mentors/HourlyRateFilter";
import MentorCard from "@/components/mentors/MentorCard";
import { MentorCardSkeletonGrid } from "@/components/mentors/MentorCardSkeleton";

type MentorsListClientProps = {
  mentors: Mentor[];
  minBound?: number;
  maxBound?: number;
  isLoading?: boolean;
  skeletonCount?: number;
};

export default function MentorsListClient({
  mentors,
  minBound = 0,
  maxBound = 200,
  isLoading = false,
  skeletonCount = 6,
}: MentorsListClientProps) {
  const [rateRange, setRateRange] = useState<HourlyRateRange>({
    minRate: minBound,
    maxRate: maxBound,
  });

  const filteredMentors = useMemo(
    () =>
      mentors.filter(
        (mentor) =>
          mentor.hourlyRate >= rateRange.minRate &&
          mentor.hourlyRate <= rateRange.maxRate,
      ),
    [mentors, rateRange.minRate, rateRange.maxRate],
  );

  const handleReset = () => {
    setRateRange({ minRate: minBound, maxRate: maxBound });
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[18rem_1fr]">
      <aside aria-label="Mentor filters">
        <HourlyRateFilter
          minRate={rateRange.minRate}
          maxRate={rateRange.maxRate}
          boundMin={minBound}
          boundMax={maxBound}
          onChange={setRateRange}
          onReset={handleReset}
        />
      </aside>

      <section aria-label="Mentor results" className="space-y-6">
        <p
          role="status"
          className="text-sm text-zinc-600 dark:text-zinc-400"
        >
          {isLoading
            ? "Loading mentors..."
            : `Showing ${filteredMentors.length} of ${mentors.length} ${
                mentors.length === 1 ? "mentor" : "mentors"
              }`}
        </p>

        {isLoading ? (
          <MentorCardSkeletonGrid
            count={skeletonCount}
            columnsClassName="grid-cols-1 md:grid-cols-2"
            label="Loading mentors"
          />
        ) : filteredMentors.length > 0 ? (
          <ul className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {filteredMentors.map((mentor) => (
              <li key={mentor.id}>
                <MentorCard mentor={mentor} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="rounded-2xl border border-dashed border-zinc-300 bg-white p-8 text-center dark:border-zinc-700 dark:bg-zinc-950">
            <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
              No mentors match the selected hourly rate range.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-4 inline-flex items-center rounded-lg bg-teal-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 dark:bg-teal-600 dark:hover:bg-teal-500"
            >
              Reset price filter
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
