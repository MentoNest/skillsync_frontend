"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import CommunityFeedTabs, { type CommunityFeedTab } from "@/components/community/CommunityFeedTabs";
import DiscussionCard from "@/components/community/DiscussionCard";
import DiscussionFeed from "@/components/community/DiscussionFeed";
import InfiniteFeedFooter from "@/components/community/InfiniteFeedFooter";
import { mergeUniqueById, useInfiniteScroll } from "@/hooks/useInfiniteScroll";
import { useDebounce } from "@/hooks/useDebounce";
import { sortPinnedFirst, useModeration } from "@/lib/community/moderation";
import { fetchCommunityDiscussions } from "@/lib/community/api";
import type { CommunityDiscussion, CommunityDiscussionSort, PaginationMeta } from "@/types/community";

const CATEGORIES = ["Mentorship", "Engineering", "Design", "Career"] as const;
const PAGE_SIZE = 6;

function formatTimestamp(value?: string): string {
  if (!value) return "Recently";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  const diffMs = Date.now() - date.getTime();
  const minutes = Math.floor(diffMs / 60000);
  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  return date.toLocaleDateString();
}

function normalizeAuthor(author: CommunityDiscussion["author"]): { name: string; avatarSrc?: string | null } {
  if (typeof author === "string") return { name: author };
  return { name: author.name, avatarSrc: author.avatarSrc };
}

function mapSort(tab: CommunityFeedTab, sort: CommunityDiscussionSort): { tab: CommunityFeedTab; sort: CommunityDiscussionSort } {
  if (tab === "trending") return { tab, sort: "trending" };
  return { tab, sort };
}

export default function CommunityDiscussionFeedClient() {
  const { user, accessToken } = useAuth();
  const [tab, setTab] = useState<CommunityFeedTab>("trending");
  const [sort, setSort] = useState<CommunityDiscussionSort>("latest");
  const [page, setPage] = useState(1);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const debouncedSearchQuery = useDebounce(searchQuery, 300);
  const [items, setItems] = useState<CommunityDiscussion[]>([]);
  const [meta, setMeta] = useState<PaginationMeta>({ page: 1, limit: PAGE_SIZE, total: 0, totalPages: 1 });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);
  const { state: moderation } = useModeration();
  const orderedItems = useMemo(() => sortPinnedFirst(items, moderation.pinnedIds), [items, moderation.pinnedIds]);

  const query = useMemo(() => {
    const mapped = mapSort(tab, sort);
    return {
      page,
      limit: PAGE_SIZE,
      tab: mapped.tab,
      sort: mapped.sort,
      categories: selectedCategories,
      search: debouncedSearchQuery,
    };
  }, [page, tab, sort, selectedCategories, debouncedSearchQuery]);

  useEffect(() => {
    const controller = new AbortController();
    setIsLoading(true);
    setError(null);

    fetchCommunityDiscussions(query, { signal: controller.signal })
      .then((response) => {
        // Page 1 replaces the list; later pages append, skipping duplicates
        // (items can shift between pages when new posts arrive).
        setItems((prev) => (query.page === 1 ? response.data : mergeUniqueById(prev, response.data)));
        setMeta(response.meta);
      })
      .catch((err: unknown) => {
        if (err instanceof Error && err.name === "AbortError") return;
        if (query.page === 1) {
          setItems([]);
          setMeta((prev) => ({ ...prev, page: 1, total: 0, totalPages: 1 }));
        }
        setError(err instanceof Error ? err.message : "Unable to load discussions right now. Please try again.");
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false);
      });

    return () => controller.abort();
  }, [query, reloadKey]);

  // Reset pagination in the same update as the filter change so only one
  // request fires (a separate reset effect caused a redundant fetch).
  const changeTab = useCallback((next: CommunityFeedTab) => {
    setTab(next);
    setPage(1);
  }, []);

  const hasMore = !error && meta.page < meta.totalPages;
  const loadMore = useCallback(() => {
    setPage((p) => (p < meta.totalPages ? p + 1 : p));
  }, [meta.totalPages]);
  const sentinelRef = useInfiniteScroll<HTMLDivElement>({ hasMore, isLoading, onLoadMore: loadMore });
  const isInitialLoad = isLoading && page === 1;

  function toggleCategory(category: string) {
    setPage(1);
    setSelectedCategories((prev) =>
      prev.includes(category) ? prev.filter((c) => c !== category) : [...prev, category],
    );
  }

  async function handleSave(
    discussionId: string,
    update: { title: string; excerpt: string },
  ): Promise<void> {
    const previous = items.find((item) => item.id === discussionId);
    if (!previous) return;

    setItems((current) =>
      current.map((item) =>
        item.id === discussionId ? { ...item, ...update } : item,
      ),
    );

    try {
      await updateCommunityDiscussion(discussionId, update, { accessToken });
    } catch (error) {
      setItems((current) =>
        current.map((item) =>
          item.id === discussionId ? previous : item,
        ),
      );
      throw error;
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
      <section aria-labelledby="community-feed-heading" className="space-y-6">
        <h2 id="community-feed-heading" className="sr-only">Community discussions</h2>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <CommunityFeedTabs value={tab} onChange={changeTab} />
          <div className="flex items-center gap-3">
            <label htmlFor="discussion-sort" className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Sort
            </label>
            <select
              id="discussion-sort"
              value={sort}
              onChange={(e) => {
                setSort(e.target.value as CommunityDiscussionSort);
                setPage(1);
              }}
              className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
            >
              <option value="latest">Latest</option>
              <option value="top">Top</option>
              <option value="trending">Trending</option>
            </select>
          </div>
        </div>

        <div className="relative">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Search discussions by title, content, author, or category..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setPage(1);
            }}
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-zinc-300 bg-white text-sm text-zinc-900 placeholder-zinc-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder-zinc-500"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-zinc-600 dark:text-zinc-400" aria-live="polite">
            {isInitialLoad ? "Loading discussions..." : `${meta.total} ${meta.total === 1 ? "discussion" : "discussions"}`}
          </p>
          {selectedCategories.length > 0 && (
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Filtered by {selectedCategories.length} {selectedCategories.length === 1 ? "category" : "categories"}
            </p>
          )}
        </div>

        <div id="community-panel" role="tabpanel" aria-labelledby={`community-tab-${tab}`}>
          {error && items.length === 0 ? (
            <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-sm text-red-800 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-200" role="alert">
              <p className="font-medium">Could not load discussions.</p>
              <p className="mt-1">{error}</p>
              <button
                type="button"
                onClick={() => setReloadKey((k) => k + 1)}
                className="mt-4 inline-flex items-center rounded-lg bg-red-700 px-4 py-2 text-sm font-semibold text-white hover:bg-red-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700 dark:bg-red-600 dark:hover:bg-red-500"
              >
                Try again
              </button>
            </div>
          ) : isInitialLoad ? (
            <div className="space-y-4" role="status" aria-label="Loading discussions" aria-busy="true">
              {Array.from({ length: PAGE_SIZE }).map((_, i) => (
                <div key={i} className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-zinc-100 motion-safe:animate-pulse dark:bg-zinc-900" />
                    <div className="space-y-2">
                      <div className="h-3 w-28 rounded bg-zinc-100 motion-safe:animate-pulse dark:bg-zinc-900" />
                      <div className="h-3 w-20 rounded bg-zinc-100 motion-safe:animate-pulse dark:bg-zinc-900" />
                    </div>
                  </div>
                  <div className="mt-4 h-4 w-3/4 rounded bg-zinc-100 motion-safe:animate-pulse dark:bg-zinc-900" />
                  <div className="mt-2 h-4 w-1/2 rounded bg-zinc-100 motion-safe:animate-pulse dark:bg-zinc-900" />
                </div>
              ))}
            </div>
          ) : items.length > 0 ? (
            <>
            <DiscussionFeed busy={isLoading}>
              {orderedItems.map((d, index) => {
                const author = normalizeAuthor(d.author);
                const authorId =
                  typeof d.author === "string" ? d.authorId : d.author.id ?? d.authorId;
                const canEdit =
                  Boolean(d.mine) ||
                  (Boolean(user?.id) && authorId === user?.id);
                return (
                  <DiscussionCard
                    key={d.id}
                    id={d.id}
                    title={d.title}
                    href={d.href}
                    excerpt={d.excerpt}
                    author={author}
                    timestamp={d.timestamp ?? formatTimestamp(d.createdAt)}
                    category={d.category}
                    likes={d.likes ?? 0}
                    replies={d.replies ?? 0}
                    isTrending={Boolean(d.isTrending ?? d.trending)}
                    isPinned={moderation.pinnedIds.includes(d.id)}
                    isLocked={moderation.lockedIds.includes(d.id)}
                    position={index + 1}
                    setSize={meta.total || -1}
                  />
                );
              })}
            </DiscussionFeed>
            {error && (
              <p role="alert" className="mt-4 text-sm text-red-800 dark:text-red-200">
                {error}{" "}
                <button
                  type="button"
                  onClick={() => setReloadKey((k) => k + 1)}
                  className="font-semibold underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
                >
                  Retry
                </button>
              </p>
            )}
            <InfiniteFeedFooter
              sentinelRef={sentinelRef}
              hasMore={hasMore}
              isLoading={isLoading}
              itemCount={items.length}
              onLoadMore={loadMore}
            />
            </>
          ) : (
            <p className="rounded-2xl border border-dashed border-zinc-300 bg-white p-8 text-center text-sm text-zinc-600 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-400">
              No discussions match the selected filters.
            </p>
          )}
        </div>

      </section>

      <aside
        className="min-w-0 space-y-6 md:grid md:grid-cols-2 md:gap-6 md:space-y-0 lg:block lg:space-y-6"
        aria-label="Community sidebar"
      >
        <div className="min-w-0 rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-base font-semibold text-zinc-950 dark:text-zinc-50">Categories</h2>
            {selectedCategories.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setPage(1);
                  setSelectedCategories([]);
                }}
                className="text-sm font-medium text-teal-700 hover:text-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 dark:focus-visible:outline-teal-300 dark:text-teal-300 dark:hover:text-teal-200"
              >
                Clear
              </button>
            )}
          </div>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">Select one or more categories to filter discussions.</p>
          <ul className="mt-3 flex flex-wrap gap-2" aria-label="Discussion categories">
            {CATEGORIES.map((category) => {
              const active = selectedCategories.includes(category);
              return (
                <li key={category}>
                  <button
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleCategory(category)}
                    className={`rounded-full px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 dark:focus-visible:outline-teal-300 ${
                      active
                        ? "bg-teal-700 text-white dark:bg-teal-500 dark:text-zinc-950"
                        : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
                    }`}
                  >
                    {category}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="min-w-0 rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
          <h2 className="text-base font-semibold text-zinc-950 dark:text-zinc-50">Upcoming Events</h2>
          <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">No upcoming events. Check back soon.</p>
        </div>
        <div className="min-w-0 rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
          <h2 className="text-base font-semibold text-zinc-950 dark:text-zinc-50">Community Statistics</h2>
          <dl className="mt-3 space-y-2 text-sm">
            <div className="flex justify-between"><dt className="text-zinc-600 dark:text-zinc-400">Members</dt><dd className="font-medium text-zinc-900 dark:text-zinc-100">1,248</dd></div>
            <div className="flex justify-between"><dt className="text-zinc-600 dark:text-zinc-400">Discussions</dt><dd className="font-medium text-zinc-900 dark:text-zinc-100">326</dd></div>
            <div className="flex justify-between"><dt className="text-zinc-600 dark:text-zinc-400">Replies</dt><dd className="font-medium text-zinc-900 dark:text-zinc-100">2,140</dd></div>
          </dl>
        </div>
      </aside>
    </div>
  );
}
