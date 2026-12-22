import CommunityDiscussionFeedClient from "@/components/community/CommunityDiscussionFeedClient";

import { useMemo } from "react";
import CommunityFeedTabs from "@/components/community/CommunityFeedTabs";
import CommunityProvider, {
  useCommunity,
} from "@/components/community/CommunityProvider";
import DiscussionFeed from "@/components/community/DiscussionFeed";
import { selectVisibleDiscussions } from "@/lib/community/communityState";
import type {
  CommunityCategory,
  CommunityDiscussion,
  CommunityEvent,
  CommunitySort,
} from "@/types/community";

const DISCUSSIONS: CommunityDiscussion[] = [
  { id: "1", author: "Maya Chen", title: "How do you structure your first mentorship session?", timestamp: "2h ago", category: "Mentorship", likes: 24, replies: 8, trending: true },
  { id: "2", author: "Jordan Rivera", title: "Best resources for system design practice", timestamp: "5h ago", category: "Engineering", likes: 18, replies: 12, trending: true },
  { id: "3", author: "Aisha Patel", title: "Sharing my career transition roadmap", timestamp: "1d ago", category: "Career", likes: 9, replies: 3, mine: true },
];

const CATEGORIES: CommunityCategory[] = [
  { id: "mentorship", name: "Mentorship" },
  { id: "engineering", name: "Engineering" },
  { id: "design", name: "Design" },
  { id: "career", name: "Career" },
];

const EVENTS: CommunityEvent[] = [
  { id: "1", title: "Mentorship kickoff: setting goals together", host: "Maya Chen", startsAt: "2027-01-15T17:00:00.000Z", registrationCount: 42 },
  { id: "2", title: "System design practice session", host: "Jordan Rivera", startsAt: "2027-01-22T17:00:00.000Z", registrationCount: 27 },
];

const SORT_OPTIONS: { id: CommunitySort; label: string }[] = [
  { id: "recent", label: "Recent" },
  { id: "likes", label: "Most liked" },
  { id: "replies", label: "Most replies" },
];

function formatEventDate(startsAt: string): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(startsAt));
}

function CommunityPageContent() {
  const { state, actions } = useCommunity();
  const { filters, sort, isLoading, error } = state;
  const items = useMemo(() => selectVisibleDiscussions(state), [state]);

  return (
    <main className="min-h-screen bg-zinc-50 px-6 py-16 dark:bg-black sm:py-20">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8">
        <section className="overflow-hidden rounded-3xl bg-gradient-to-r from-teal-700 via-teal-600 to-emerald-500 px-6 py-10 text-white shadow-sm sm:px-10">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-50/90">Community</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Learn and grow together</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-teal-50/90">
            Ask questions, share experiences, and connect with mentors and mentees.
          </p>
        </section>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <section aria-label="Community feed" className="space-y-6">
            <CommunityFeedTabs
              value={filters.tab}
              onChange={(tab) => actions.setFilter({ tab })}
            />
            <div className="flex flex-wrap items-end gap-4">
              <div className="min-w-48 flex-1">
                <label htmlFor="community-search" className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  Search discussions
                </label>
                <input
                  id="community-search"
                  type="search"
                  value={filters.search}
                  onChange={(event) => actions.setFilter({ search: event.target.value })}
                  placeholder="Search by title, author, or tag"
                  className="mt-1 w-full rounded-xl border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
                />
              </div>
              <div>
                <label htmlFor="community-sort" className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  Sort by
                </label>
                <select
                  id="community-sort"
                  value={sort}
                  onChange={(event) => actions.setSort(event.target.value as CommunitySort)}
                  className="mt-1 block rounded-xl border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
                >
                  {SORT_OPTIONS.map((option) => (
                    <option key={option.id} value={option.id}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {error && (
              <div
                role="alert"
                className="flex items-start justify-between gap-4 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200"
              >
                <p>{error}</p>
                <button
                  type="button"
                  onClick={() => actions.setError(null)}
                  className="shrink-0 font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
                >
                  Dismiss
                </button>
              </div>
            )}

            <div
              id={`community-panel-${filters.tab}`}
              role="tabpanel"
              aria-labelledby={`community-tab-${filters.tab}`}
              aria-busy={isLoading}
            >
              {isLoading ? (
                <div role="status" className="space-y-4">
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">Loading discussions…</p>
                  <div aria-hidden="true" className="space-y-4">
                    {[0, 1, 2].map((index) => (
                      <div
                        key={index}
                        className="h-28 animate-pulse rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950"
                      />
                    ))}
                  </div>
                </div>
              ) : (
                <DiscussionFeed>
                  {items.length > 0 ? items.map((d) => (
                    <article key={d.id} className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
                      <div className="flex items-center justify-between gap-3">
                        <p className="text-sm text-zinc-500 dark:text-zinc-400"><span className="font-medium text-zinc-800 dark:text-zinc-200">{d.author}</span> · {d.timestamp}</p>
                        <span className="rounded-full bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">{d.category}</span>
                      </div>
                      <h2 className="mt-2 text-base font-semibold text-zinc-950 dark:text-zinc-50">{d.title}</h2>
                      {d.excerpt && <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">{d.excerpt}</p>}
                      <div className="mt-4 flex gap-4 text-sm text-zinc-600 dark:text-zinc-400">
                        <span>{d.likes} likes</span>
                        <span>{d.replies} replies</span>
                      </div>
                    </article>
                  )) : (
                    <div className="rounded-2xl border border-dashed border-zinc-300 bg-white p-8 text-center dark:border-zinc-700 dark:bg-zinc-950">
                      <p className="text-sm text-zinc-600 dark:text-zinc-400">No discussions match your filters.</p>
                      <button
                        type="button"
                        onClick={() => actions.setFilter({ tab: "latest", category: null, search: "" })}
                        className="mt-4 rounded-full bg-teal-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 dark:bg-teal-600 dark:hover:bg-teal-500"
                      >
                        Clear filters
                      </button>
                    </div>
                  )}
                </DiscussionFeed>
              )}
            </div>
          </section>

          <aside className="space-y-6" aria-label="Community sidebar">
            <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
              <h2 className="text-base font-semibold text-zinc-950 dark:text-zinc-50">Categories</h2>
              <ul className="mt-3 flex flex-wrap gap-2 text-sm">
                <li>
                  <button
                    type="button"
                    aria-pressed={filters.category === null}
                    onClick={() => actions.setFilter({ category: null })}
                    className={`rounded-full px-3 py-1 font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${
                      filters.category === null
                        ? "bg-teal-700 text-white dark:bg-teal-600"
                        : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
                    }`}
                  >
                    All
                  </button>
                </li>
                {state.categories.map((category) => {
                  const selected = filters.category === category.name;
                  return (
                    <li key={category.id}>
                      <button
                        type="button"
                        aria-pressed={selected}
                        onClick={() =>
                          actions.setFilter({ category: selected ? null : category.name })
                        }
                        className={`rounded-full px-3 py-1 font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${
                          selected
                            ? "bg-teal-700 text-white dark:bg-teal-600"
                            : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
                        }`}
                      >
                        {category.name}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
            <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
              <h2 className="text-base font-semibold text-zinc-950 dark:text-zinc-50">Upcoming Events</h2>
              {state.events.length > 0 ? (
                <ul className="mt-3 space-y-4">
                  {state.events.map((event) => (
                    <li key={event.id}>
                      <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">{event.title}</p>
                      <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                        <time dateTime={event.startsAt}>{formatEventDate(event.startsAt)}</time>
                        {" · Hosted by "}{event.host}
                      </p>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400">
                        {event.registrationCount} registered
                      </p>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">No upcoming events. Check back soon.</p>
              )}
            </div>
            <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
              <h2 className="text-base font-semibold text-zinc-950 dark:text-zinc-50">Community Statistics</h2>
              <dl className="mt-3 space-y-2 text-sm">
                <div className="flex justify-between"><dt className="text-zinc-600 dark:text-zinc-400">Members</dt><dd className="font-medium text-zinc-900 dark:text-zinc-100">1,248</dd></div>
                <div className="flex justify-between"><dt className="text-zinc-600 dark:text-zinc-400">Discussions</dt><dd className="font-medium text-zinc-900 dark:text-zinc-100">326</dd></div>
                <div className="flex justify-between"><dt className="text-zinc-600 dark:text-zinc-400">Replies</dt><dd className="font-medium text-zinc-900 dark:text-zinc-100">2,140</dd></div>
              </dl>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}

export default function CommunityPage() {
  return (
    <CommunityProvider
      initialState={{ discussions: DISCUSSIONS, categories: CATEGORIES, events: EVENTS }}
    >
      <CommunityPageContent />
    </CommunityProvider>
  );
}
