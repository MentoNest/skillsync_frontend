"use client";

import { memo, useCallback, useState } from "react";
import { trackCommunityEvent } from "@/lib/analytics/community";

type Props = {
  discussionId: string;
  title: string;
  likes: number;
  href?: string;
};

const buttonClassName =
  "inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 dark:focus-visible:outline-teal-300";
const idleClassName =
  "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800";
const activeClassName = "bg-teal-700 text-white dark:bg-teal-500 dark:text-zinc-950";

function DiscussionEngagementBar({ discussionId, title, likes, href }: Props) {
  const [liked, setLiked] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const [shareStatus, setShareStatus] = useState<string | null>(null);

  const toggleLike = useCallback(() => {
    const next = !liked;
    setLiked(next);
    trackCommunityEvent({ name: "community_discussion_like", discussionId, liked: next });
  }, [discussionId, liked]);

  const toggleBookmark = useCallback(() => {
    const next = !bookmarked;
    setBookmarked(next);
    trackCommunityEvent({ name: "community_discussion_bookmark", discussionId, bookmarked: next });
  }, [discussionId, bookmarked]);

  const share = useCallback(async () => {
    const url = new URL(
      href ?? `/community/discussions/${encodeURIComponent(discussionId)}`,
      window.location.origin,
    ).toString();
    try {
      if (typeof navigator.share === "function") {
        await navigator.share({ title, url });
        trackCommunityEvent({ name: "community_discussion_share", discussionId, method: "native" });
        return;
      }
      await navigator.clipboard.writeText(url);
      trackCommunityEvent({ name: "community_discussion_share", discussionId, method: "clipboard" });
      setShareStatus("Link copied");
      window.setTimeout(() => setShareStatus(null), 2000);
    } catch {
      // User cancelled the share sheet or clipboard is unavailable.
    }
  }, [discussionId, href, title]);

  return (
    <div role="group" aria-label={`Actions for ${title}`} className="mt-4 flex flex-wrap items-center gap-2">
      <button
        type="button"
        aria-pressed={liked}
        aria-label={`Like (${likes + (liked ? 1 : 0)} likes)`}
        onClick={toggleLike}
        className={`${buttonClassName} ${liked ? activeClassName : idleClassName}`}
      >
        <span aria-hidden="true">{liked ? "Liked" : "Like"} · {likes + (liked ? 1 : 0)}</span>
      </button>
      <button
        type="button"
        aria-pressed={bookmarked}
        onClick={toggleBookmark}
        className={`${buttonClassName} ${bookmarked ? activeClassName : idleClassName}`}
      >
        {bookmarked ? "Bookmarked" : "Bookmark"}
      </button>
      <button type="button" onClick={share} className={`${buttonClassName} ${idleClassName}`}>
        Share
      </button>
      <span role="status" className="text-xs text-zinc-700 dark:text-zinc-300">
        {shareStatus}
      </span>
    </div>
  );
}

export default memo(DiscussionEngagementBar);
