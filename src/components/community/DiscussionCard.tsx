import Link from "next/link";
import { memo } from "react";
import DiscussionEngagementBar from "./DiscussionEngagementBar";
import AuthorAvatar from "./AuthorAvatar";
import DiscussionMetadata from "./DiscussionMetadata";
import TrendingDiscussionBadge from "./TrendingDiscussionBadge";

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
}: DiscussionCardProps) {
  return (
    <article id={`discussion-${id}`} className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-950">
      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 items-start gap-3">
          <AuthorAvatar name={author.name} src={author.avatarSrc} size="md" />
          <div className="min-w-0">
            <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">{author.name}</p>
            {href ? (
              <Link href={href} className="mt-1 block text-base font-semibold text-zinc-950 hover:text-teal-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 dark:text-zinc-50 dark:hover:text-teal-300">
                {title}
              </Link>
            ) : (
              <h2 className="mt-1 text-base font-semibold text-zinc-950 dark:text-zinc-50">{title}</h2>
            )}
          </div>
        </div>
        {isTrending && (
          <TrendingDiscussionBadge />
        )}
      </div>

      {excerpt && <p className="mt-3 text-sm leading-6 text-zinc-600 dark:text-zinc-400">{excerpt}</p>}

      <DiscussionMetadata timestamp={timestamp} dateTime={dateTime} category={category} likes={likes} replies={replies} />
      <DiscussionEngagementBar discussionId={id} title={title} likes={likes} href={href} />
    </article>
  );
}

// Memoized: feed re-renders (tab/sort/loading changes) skip unchanged cards.
export default memo(DiscussionCard);
