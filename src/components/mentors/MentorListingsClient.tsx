"use client";

import { useCallback, useEffect, useState } from "react";
import type {
  Mentor,
  MentorAvailability,
  MentorExperienceLevel,
  MentorSortOption,
  MentorSortOrder,
  PaginationMeta,
} from "@/types/mentor";
import {
  MENTOR_AVAILABILITIES,
  MENTOR_EXPERIENCE_LEVELS,
  MENTOR_INDUSTRIES,
  MENTOR_SORT_OPTIONS,
} from "@/lib/mentors";
import { fetchMentors } from "@/lib/mentors/api";
import MentorCard from "@/components/mentors/MentorCard";
import MentorSortSelect from "@/components/mentors/MentorSortSelect";

const DEFAULT_PAGE_SIZE = 9;

const INITIAL_META: PaginationMeta = {
  page: 1,
  limit: DEFAULT_PAGE_SIZE,
  total: 0,
  totalPages: 1,
};

function MentorCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="flex h-full flex-col rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950"
    >
      <div className="flex items-start gap-4">
        <div className="h-14 w-14 shrink-0 animate-pulse rounded-full bg-zinc-200 dark:bg-zinc-800" />
        <div className="flex-1 space-y-2">
          <div className="h-5 w-36 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
          <div className="h-4 w-48 animate-pulse rounded bg-zinc-100 dark:bg-zinc-900" />
        </div>
      </div>
      <div className="mt-4 flex gap-2">
        <div className="h-6 w-20 animate-pulse rounded-full bg-zinc-100 dark:bg-zinc-900" />
        <div className="h-6 w-16 animate-pulse rounded-full bg-zinc-100 dark:bg-zinc-900" />
      </div>
      <div className="mt-4 h-10 w-full animate-pulse rounded bg-zinc-100 dark:bg-zinc-900" />
      <div className="mt-4 flex-1 space-y-2">
        <div className="h-4 w-full animate-pulse rounded bg-zinc-100 dark:bg-zinc-900" />
        <div className="h-4 w-5/6 animate-pulse rounded bg-zinc-100 dark:bg-zinc-900" />
      </div>
      <div className="mt-5 flex gap-2">
        <div className="h-6 w-16 animate-pulse rounded-full bg-zinc-100 dark:bg-zinc-900" />
        <div className="h-6 w-20 animate-pulse rounded-full bg-zinc-100 dark:bg-zinc-900" />
      </div>
    </div>
  );
}

export default function MentorListingsClient() {
  const [mentors, setMentors] = useState<Mentor[]>([]);
  const [meta, setMeta] = useState<PaginationMeta>(INITIAL_META);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [industry, setIndustry] = useState("");
  const [experienceLevel, setExperienceLevel] = useState<
    MentorExperienceLevel | ""
  >("");
  const [availability, setAvailability] = useState<MentorAvailability | "">("");
  const [sort, setSort] = useState<MentorSortOption>("rating");
  const [order, setOrder] = useState<MentorSortOrder>("desc");
  const [page, setPage] = useState(1);
  const [retryCount, setRetryCount] = useState(0);

  // Debounce search input slightly to avoid unnecessary API requests while typing.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setSearch(searchInput);
      setPage(1);
    }, 300);
    return () => window.clearTimeout(timer);
  }, [searchInput]);

  useEffect(() => {
    const controller = new AbortController();

    async function loadMentors() {
      setIsLoading(true);
      setError(null);

      try {
        const response = await fetchMentors(
          {
            page,
            limit: DEFAULT_PAGE_SIZE,
            search: search || undefined,
            industry: industry || undefined,
            experienceLevel: experienceLevel || undefined,
            availability: availability || undefined,
            sort,
            order,
          },
          { signal: controller.signal },
        );

        setMentors(response.data);
        setMeta(response.meta);
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") {
          return;
        }
        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong while loading mentors.",
        );
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    void loadMentors();

    return () => {
      controller.abort();
    };
  }, [page, search, industry, experienceLevel, availability, sort, order, retryCount]);

  const handleSortChange = useCallback((nextSort: MentorSortOption) => {
    const defaultOrder =
      MENTOR_SORT_OPTIONS.find((option) => option.value === nextSort)
        ?.defaultOrder ?? "desc";
    setSort(nextSort);
    setOrder(defaultOrder);
    setPage(1);
  }, []);

  const handleOrderToggle = useCallback(() => {
    setOrder((prev) => (prev === "asc" ? "desc" : "asc"));
    setPage(1);
  }, []);

  const handleClearFilters = useCallback(() => {
    setSearchInput("");
    setSearch("");
    setIndustry("");
    setExperienceLevel("");
    setAvailability("");
    setSort("rating");
    setOrder("desc");
    setPage(1);
  }, []);

  const hasActiveFilters = Boolean(
    searchInput.trim() || industry || experienceLevel || availability,
  );

  const rangeStart = meta.total === 0 ? 0 : (meta.page - 1) * meta.limit + 1;
  const rangeEnd = Math.min(meta.page * meta.limit, meta.total);

  return (
    <div className="flex flex-col gap-8">
      <section
        aria-label="Search, filter, and sort mentors"
        className="flex flex-col gap-4 rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950"
      >
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1">
            <label htmlFor="mentor-search" className="sr-only">
              Search mentors by name, skill, or headline
            </label>
            <input
              id="mentor-search"
              type="search"
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
              placeholder="Search by name, skill, or headline..."
              className="w-full rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
            />
          </div>

          <MentorSortSelect
            sort={sort}
            order={order}
            onSortChange={handleSortChange}
            onOrderToggle={handleOrderToggle}
            disabled={isLoading}
          />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          <div className="flex flex-col gap-1">
            <label
              htmlFor="filter-industry"
              className="text-xs font-medium text-zinc-600 dark:text-zinc-400"
            >
              Industry
            </label>
            <select
              id="filter-industry"
              value={industry}
              onChange={(event) => {
                setIndustry(event.target.value);
                setPage(1);
              }}
              className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
            >
              <option value="">All industries</option>
              {MENTOR_INDUSTRIES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label
              htmlFor="filter-experience"
              className="text-xs font-medium text-zinc-600 dark:text-zinc-400"
            >
              Experience level
            </label>
            <select
              id="filter-experience"
              value={experienceLevel}
              onChange={(event) => {
                setExperienceLevel(
                  event.target.value as MentorExperienceLevel | "",
                );
                setPage(1);
              }}
              className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
            >
              <option value="">All levels</option>
              {MENTOR_EXPERIENCE_LEVELS.map((level) => (
                <option key={level} value={level}>
                  {level}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label
              htmlFor="filter-availability"
              className="text-xs font-medium text-zinc-600 dark:text-zinc-400"
            >
              Availability
            </label>
            <select
              id="filter-availability"
              value={availability}
              onChange={(event) => {
                setAvailability(event.target.value as MentorAvailability | "");
                setPage(1);
              }}
              className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
            >
              <option value="">Any availability</option>
              {MENTOR_AVAILABILITIES.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-end">
            <button
              type="button"
              onClick={handleClearFilters}
              disabled={!hasActiveFilters && sort === "rating" && order === "desc"}
              className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              Clear filters
            </button>
          </div>
        </div>
      </section>

      <div className="flex items-center justify-between text-sm text-zinc-600 dark:text-zinc-400">
        <p role="status" aria-live="polite">
          {isLoading
            ? "Loading mentors..."
            : error
              ? "Unable to load mentor count."
              : meta.total === 0
                ? "No mentors found."
                : `Showing ${rangeStart}–${rangeEnd} of ${meta.total} mentor${
                    meta.total === 1 ? "" : "s"
                  }`}
        </p>
      </div>

      {isLoading ? (
        <div
          aria-busy="true"
          role="status"
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <span className="sr-only">Loading mentor listings</span>
          {Array.from({ length: 6 }).map((_, index) => (
            <MentorCardSkeleton key={index} />
          ))}
        </div>
      ) : error ? (
        <div
          role="alert"
          className="flex flex-col items-start gap-4 rounded-2xl border border-rose-200 bg-rose-50 p-6 text-rose-900 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200"
        >
          <div>
            <h2 className="text-base font-semibold">
              Failed to load mentors
            </h2>
            <p className="mt-1 text-sm text-rose-800 dark:text-rose-300">
              {error}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setRetryCount((count) => count + 1)}
            className="rounded-lg bg-rose-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-rose-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-700"
          >
            Try again
          </button>
        </div>
      ) : mentors.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-zinc-300 bg-white px-6 py-16 text-center dark:border-zinc-700 dark:bg-zinc-950">
          <h2 className="text-lg font-semibold text-zinc-950 dark:text-zinc-50">
            No mentors match your criteria
          </h2>
          <p className="max-w-md text-sm text-zinc-600 dark:text-zinc-400">
            Try adjusting your search query or clearing active filters to see
            more mentors.
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleClearFilters}
              className="mt-2 rounded-lg bg-teal-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
            >
              Reset filters
            </button>
          )}
        </div>
      ) : (
        <>
          <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {mentors.map((mentor) => (
              <li key={mentor.id}>
                <MentorCard mentor={mentor} />
              </li>
            ))}
          </ul>

          {meta.totalPages > 1 && (
            <nav
              aria-label="Mentor listings pagination"
              className="flex flex-wrap items-center justify-between gap-4 border-t border-zinc-200 pt-6 dark:border-zinc-800"
            >
              <button
                type="button"
                disabled={meta.page <= 1}
                onClick={() => setPage((prev) => Math.max(1, prev - 1))}
                className="rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-900"
              >
                &larr; Previous
              </button>

              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                Page{" "}
                <span className="font-semibold text-zinc-950 dark:text-zinc-50">
                  {meta.page}
                </span>{" "}
                of{" "}
                <span className="font-semibold text-zinc-950 dark:text-zinc-50">
                  {meta.totalPages}
                </span>
              </p>

              <button
                type="button"
                disabled={meta.page >= meta.totalPages}
                onClick={() =>
                  setPage((prev) => Math.min(meta.totalPages, prev + 1))
                }
                className="rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-900"
              >
                Next &rarr;
              </button>
            </nav>
          )}
        </>
      )}
    </div>
  );
}
