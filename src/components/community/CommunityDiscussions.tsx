"use client";

import { useCallback, useMemo, useState } from "react";
import { useDebounce } from "@/hooks/useDebounce";
import { mergeUniqueById, useInfiniteScroll } from "@/hooks/useInfiniteScroll";
import { sortPinnedFirst, useModeration } from "@/lib/community/moderation";
import { sortDiscussions, type DiscussionSortOption } from "@/lib/community/sortDiscussions";
import CommunityFeedTabs, { type CommunityFeedTab } from "./CommunityFeedTabs";
import CommunityEmptyState from "./CommunityEmptyState";
import DiscussionCard from "./DiscussionCard";
import DiscussionFeed from "./DiscussionFeed";
import DiscussionSortControl from "./DiscussionSortControl";
import InfiniteFeedFooter from "./InfiniteFeedFooter";
import type { CommunityDiscussion } from "./communityDiscussions";

const PAGE_SIZE = 5;

type Props = {
  discussions: CommunityDiscussion[];
  onStartDiscussion: () => void;
};

function matchesSearch(discussion: CommunityDiscussion, query: string): boolean {
  const q = query.toLowerCase();
  return (
    discussion.title.toLowerCase().includes(q) ||
    (discussion.excerpt?.toLowerCase().includes(q) ?? false) ||
    discussion.author.toLowerCase().includes(q) ||
    discussion.category.toLowerCase().includes(q)
  );
}

export default function CommunityDiscussions({
  discussions,
  onStartDiscussion,
}: Props) {
  const [tab, setTab] = useState<CommunityFeedTab>("trending");
  const [sort, setSort] = useState<DiscussionSortOption>("trending");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [searchQuery, setSearchQuery] = useState("");
  const debouncedQuery = useDebounce(searchQuery, 300);
  const { state: moderation } = useModeration();

  // De-duplicate source data so a repeated id can never render twice.
  const filtered = useMemo(() => {
    const source = mergeUniqueById([], discussions);
    const tabFiltered =
      tab === "trending"
        ? source.filter((d) => d.trending)
        : tab === "my-posts"
          ? source.filter((d) => d.mine)
          : source;
    const searched = debouncedQuery.trim()
      ? tabFiltered.filter((d) => matchesSearch(d, debouncedQuery.trim()))
      : tabFiltered;
    const sorted = sortDiscussions(searched, sort);
    return sortPinnedFirst(sorted, moderation.pinnedIds);
  }, [discussions, tab, sort, debouncedQuery, moderation.pinnedIds]);

  const handleTabChange = useCallback((nextTab: CommunityFeedTab) => {
    setTab(nextTab);
    setVisibleCount(PAGE_SIZE);
  }, []);

  const handleSortChange = useCallback((nextSort: DiscussionSortOption) => {
    setSort(nextSort);
    setVisibleCount(PAGE_SIZE);
  }, []);

  const handleSearchChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setVisibleCount(PAGE_SIZE);
  }, []);

  const items = useMemo(() => filtered.slice(0, visibleCount), [filtered, visibleCount]);
  const hasMore = visibleCount < filtered.length;

  const loadMore = useCallback(() => {
    setVisibleCount((count) => Math.min(count + PAGE_SIZE, filtered.length));
  }, [filtered.length]);

  const sentinelRef = useInfiniteScroll<HTMLDivElement>({ hasMore, isLoading: false, onLoadMore: loadMore });

  const isSearching = debouncedQuery.trim().length > 0;

  return (
    <section aria-labelledby="community-feed-heading" className="space-y-6">
      <h2 id="community-feed-heading" className="sr-only">
        Community discussions
      </h2>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <CommunityFeedTabs value={tab} onChange={handleTabChange} />
        <DiscussionSortControl value={sort} onChange={handleSortChange} />
      </div>

      <div className="relative">
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          type="search"
          value={searchQuery}
          onChange={handleSearchChange}
          placeholder="Search by title, content, author, or category…"
          aria-label="Search discussions"
          aria-controls="community-panel"
          className="w-full rounded-xl border border-zinc-300 bg-white py-2 pl-9 pr-4 text-sm text-zinc-900 placeholder-zinc-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder-zinc-500"
        />
        {searchQuery && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => { setSearchQuery(""); setVisibleCount(PAGE_SIZE); }}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-zinc-400 hover:text-zinc-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 dark:hover:text-zinc-200"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        )}
      </div>

      {isSearching && (
        <p className="text-sm text-zinc-500 dark:text-zinc-400" aria-live="polite">
          {filtered.length === 0
            ? "No discussions match your search."
            : `${filtered.length} ${filtered.length === 1 ? "discussion" : "discussions"} found`}
        </p>
      )}

      <div
        id="community-panel"
        role="tabpanel"
        aria-labelledby={`community-tab-${tab}`}
        tabIndex={0}
        className="rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700 dark:focus-visible:outline-teal-300"
      >
        {items.length > 0 ? (
          <>
            <DiscussionFeed>
              {items.map((discussion, index) => (
                <DiscussionCard
                  key={discussion.id}
                  id={discussion.id}
                  title={discussion.title}
                  href={discussion.id.startsWith("local-")
                    ? undefined
                    : `/community/discussions/${encodeURIComponent(discussion.id)}`}
                  author={{ name: discussion.author }}
                  timestamp={discussion.timestamp}
                  dateTime={discussion.dateTime}
                  category={discussion.category}
                  likes={discussion.likes}
                  replies={discussion.replies}
                  isTrending={discussion.trending}
                  isPinned={moderation.pinnedIds.includes(discussion.id)}
                  isLocked={moderation.lockedIds.includes(discussion.id)}
                  excerpt={discussion.excerpt}
                  position={index + 1}
                  setSize={filtered.length}
                />
              ))}
            </DiscussionFeed>
            <InfiniteFeedFooter
              sentinelRef={sentinelRef}
              hasMore={hasMore}
              isLoading={false}
              itemCount={items.length}
              onLoadMore={loadMore}
            />
          </>
        ) : (
          <CommunityEmptyState
            title={
              isSearching
                ? "No results found"
                : tab === "my-posts"
                  ? "No discussions from you yet"
                  : "No discussions yet"
            }
            message={
              isSearching
                ? `No discussions match "${debouncedQuery.trim()}". Try a different search term.`
                : tab === "my-posts"
                  ? "Start a discussion to share your questions and ideas with the community."
                  : "Be the first to start a conversation and connect with the community."
            }
            onStartDiscussion={onStartDiscussion}
          />
        )}
      </div>
    </section>
  );
}
