"use client";

import Link from "next/link";
import { memo } from "react";
import DiscussionEngagementBar from "./DiscussionEngagementBar";
import AuthorAvatar from "./AuthorAvatar";
import DiscussionMetadata from "./DiscussionMetadata";
import TrendingDiscussionBadge from "./TrendingDiscussionBadge";

export type DiscussionUpdate = {
  title: string;
  excerpt: string;
};

export type DiscussionCardProps = {
  id: string;
  title: string;
  href?: string;
  author: { name: string; avatarSrc?: string | null };
  timestamp: string;
  dateTime: string;
  category: string;
  likes: number;
  replies: number;
  isTrending?: boolean;
  excerpt?: string;
  /** 1-based position within the feed (ARIA feed pattern). */
  position?: number;
  /** Total items in the feed, or -1 if unknown. */
  setSize?: number;
};

function DiscussionCard({
  id,
  title,
  href,
  author,
  timestamp,
  dateTime,
  category,
  likes,
  replies,
  isTrending = false,
  excerpt,
  position,
  setSize,
}: DiscussionCardProps) {
  const titleId = `discussion-${id}-title`;
  return (
    <article
      id={`discussion-${id}`}
      aria-labelledby={titleId}
      aria-posinset={position}
      aria-setsize={position !== undefined ? (setSize ?? -1) : undefined}
      tabIndex={position !== undefined ? -1 : undefined}
      className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 dark:focus-visible:outline-teal-300 rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-950">
      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 items-start gap-3">
          <AuthorAvatar name={author.name} src={author.avatarSrc} size="md" />
          <div className="min-w-0">
            <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
              <span className="sr-only">Posted by </span>
              {author.name}
            </p>
            <h3 id={titleId} className="mt-1 text-base font-semibold text-zinc-950 dark:text-zinc-50">
              {href ? (
                <Link href={href} className="rounded hover:text-teal-700 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 dark:hover:text-teal-300 dark:focus-visible:outline-teal-300">
                  {title}
                </Link>
              ) : (
                title
              )}
            </h3>
          </div>
        </div>
        {isTrending && !isEditing && (
          <span className="inline-flex shrink-0 items-center rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700 ring-1 ring-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:ring-amber-900">
            Trending
          </span>
        {isTrending && (
          <TrendingDiscussionBadge />
        )}
      </div>

      {excerpt && <p className="mt-3 text-sm leading-6 text-zinc-700 dark:text-zinc-300">{excerpt}</p>}

      {canEdit && !isEditing && (
        <button
          type="button"
          onClick={beginEditing}
          className="mt-4 text-sm font-semibold text-teal-700 hover:text-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 dark:text-teal-300 dark:hover:text-teal-200"
        >
          Edit
        </button>
      )}
      <DiscussionMetadata timestamp={timestamp} dateTime={dateTime} category={category} likes={likes} replies={replies} />
      <DiscussionEngagementBar discussionId={id} title={title} likes={likes} href={href} />
    </article>
  );
}

// Memoized: feed re-renders (tab/sort/loading changes) skip unchanged cards.
export default memo(DiscussionCard);
