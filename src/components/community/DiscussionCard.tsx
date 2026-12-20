import Link from "next/link";
import AuthorAvatar from "./AuthorAvatar";

export type DiscussionCardProps = {
  id: string;
  title: string;
  href?: string;
  author: { name: string; avatarSrc?: string | null };
  timestamp: string;
  category: string;
  likes: number;
  replies: number;
  isTrending?: boolean;
  excerpt?: string;
};

export default function DiscussionCard({
  id,
  title,
  href,
  author,
  timestamp,
  category,
  likes,
  replies,
  isTrending = false,
  excerpt,
}: DiscussionCardProps) {
  const resolvedHref = href ?? `/community/${id}`;
  return (
    <article className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-950">
      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 items-start gap-3">
          <AuthorAvatar name={author.name} src={author.avatarSrc} size="md" />
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
              <span className="font-medium text-zinc-900 dark:text-zinc-100">{author.name}</span>
              <span aria-hidden="true" className="text-zinc-400">?</span>
              <time className="text-zinc-500 dark:text-zinc-400">{timestamp}</time>
            </div>
            <Link href={resolvedHref} className="mt-1 block text-base font-semibold text-zinc-950 hover:text-teal-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 dark:text-zinc-50 dark:hover:text-teal-300">
              {title}
            </Link>
          </div>
        </div>
        {isTrending && (
          <span className="inline-flex shrink-0 items-center rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700 ring-1 ring-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:ring-amber-900">
            Trending
          </span>
        )}
      </div>

      {excerpt && <p className="mt-3 text-sm leading-6 text-zinc-600 dark:text-zinc-400">{excerpt}</p>}

      <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-zinc-600 dark:text-zinc-400">
        <span className="inline-flex items-center rounded-full bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
          {category}
        </span>
        <span aria-label={`${likes} likes`} className="inline-flex items-center gap-1">
          <svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4"><path d="M10.75 3.5a.75.75 0 0 0-1.5 0v5.69L7.03 6.97a.75.75 0 0 0-1.06 1.06l3.5 3.5c.3.3.77.3 1.06 0l3.5-3.5a.75.75 0 1 0-1.06-1.06l-2.22 2.22V3.5Z"/><path d="M4 13.25a.75.75 0 0 1 .75-.75h10.5a.75.75 0 0 1 0 1.5H4.75a.75.75 0 0 1-.75-.75Z"/></svg>
          {likes}
        </span>
        <span aria-label={`${replies} replies`} className="inline-flex items-center gap-1">
          <svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4"><path d="M3 5.75A2.75 2.75 0 0 1 5.75 3h8.5A2.75 2.75 0 0 1 17 5.75v5.5A2.75 2.75 0 0 1 14.25 14H7.56l-2.72 2.72A.75.75 0 0 1 3.56 16.2l.19-2.2A2.74 2.74 0 0 1 3 11.25v-5.5Z"/></svg>
          {replies}
        </span>
      </div>
    </article>
  );
}
