"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { mergeUniqueById, useInfiniteScroll } from "@/hooks/useInfiniteScroll";
import { sortPinnedFirst, useModeration } from "@/lib/community/moderation";
import CommunityFeedTabs, { type CommunityFeedTab } from "./CommunityFeedTabs";
import CommunityEmptyState from "./CommunityEmptyState";
import DiscussionCard from "./DiscussionCard";
import DiscussionFeed from "./DiscussionFeed";
import InfiniteFeedFooter from "./InfiniteFeedFooter";
import type { CommunityDiscussion } from "./communityDiscussions";

const PAGE_SIZE = 5;

type Props = {
  discussions: CommunityDiscussion[];
  onStartDiscussion: () => void;
};

export default function CommunityDiscussions({
  discussions,
  onStartDiscussion,
}: Props) {
  const [tab, setTab] = useState<CommunityFeedTab>("trending");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const { state: moderation } = useModeration();

  // De-duplicate source data so a repeated id can never render twice.
  const filtered = useMemo(() => {
    const source = mergeUniqueById([], discussions);
    const visible =
      tab === "trending"
        ? source.filter((discussion) => discussion.trending)
        : tab === "my-posts"
          ? source.filter((discussion) => discussion.mine)
          : source;
    // Pinned discussions always sit at the top of the feed.
    return sortPinnedFirst(visible, moderation.pinnedIds);
  }, [discussions, tab, moderation.pinnedIds]);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [tab]);

  const items = useMemo(() => filtered.slice(0, visibleCount), [filtered, visibleCount]);
  const hasMore = visibleCount < filtered.length;

  const loadMore = useCallback(() => {
    setVisibleCount((count) => Math.min(count + PAGE_SIZE, filtered.length));
  }, [filtered.length]);

  const sentinelRef = useInfiniteScroll<HTMLDivElement>({ hasMore, isLoading: false, onLoadMore: loadMore });

  return (
    <section aria-labelledby="community-feed-heading" className="space-y-6">
      <h2 id="community-feed-heading" className="sr-only">
        Community discussions
      </h2>
      <CommunityFeedTabs value={tab} onChange={setTab} />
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
                  href={discussion.id.startsWith("local-") ? undefined : `/community/${discussion.id}`}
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
            title={tab === "my-posts" ? "No discussions from you yet" : "No discussions yet"}
            message={
              tab === "my-posts"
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
