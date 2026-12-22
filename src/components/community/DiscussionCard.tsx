"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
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
  canEdit?: boolean;
  onSave?: (update: DiscussionUpdate) => Promise<void>;
};

export default function DiscussionCard({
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
  canEdit = false,
  onSave,
}: DiscussionCardProps) {
  const resolvedHref = href ?? `/community/${id}`;
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(title);
  const [editExcerpt, setEditExcerpt] = useState(excerpt ?? "");
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  function beginEditing() {
    setEditTitle(title);
    setEditExcerpt(excerpt ?? "");
    setSaveError(null);
    setIsEditing(true);
  }

  function cancelEditing() {
    setEditTitle(title);
    setEditExcerpt(excerpt ?? "");
    setSaveError(null);
    setIsEditing(false);
  }

  async function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!onSave || isSaving) return;

    setIsSaving(true);
    setSaveError(null);
    try {
      await onSave({ title: editTitle.trim(), excerpt: editExcerpt.trim() });
      setIsEditing(false);
    } catch (error) {
      setSaveError(
        error instanceof Error
          ? error.message
          : "Unable to update the discussion. Please try again.",
      );
    } finally {
      setIsSaving(false);
    }
  }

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
        {isTrending && !isEditing && (
          <span className="inline-flex shrink-0 items-center rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700 ring-1 ring-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:ring-amber-900">
            Trending
          </span>
        {isTrending && (
          <TrendingDiscussionBadge />
        )}
      </div>

      {isEditing ? (
        <form className="mt-4 space-y-4" onSubmit={handleSave}>
          <div>
            <label htmlFor={`discussion-title-${id}`} className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Title
            </label>
            <input
              id={`discussion-title-${id}`}
              value={editTitle}
              onChange={(event) => setEditTitle(event.target.value)}
              required
              maxLength={200}
              className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-950 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
            />
          </div>
          <div>
            <label htmlFor={`discussion-content-${id}`} className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Content
            </label>
            <textarea
              id={`discussion-content-${id}`}
              value={editExcerpt}
              onChange={(event) => setEditExcerpt(event.target.value)}
              rows={4}
              maxLength={4000}
              className="mt-1 w-full resize-y rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-950 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
            />
          </div>
          {saveError && (
            <p role="alert" className="text-sm text-red-700 dark:text-red-300">
              {saveError}
            </p>
          )}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              disabled={isSaving || editTitle.trim().length === 0}
              className="inline-flex items-center rounded-lg bg-teal-700 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 dark:bg-teal-500 dark:text-zinc-950 dark:hover:bg-teal-400"
            >
              {isSaving ? "Saving..." : "Save"}
            </button>
            <button
              type="button"
              onClick={cancelEditing}
              disabled={isSaving}
              className="inline-flex items-center rounded-lg border border-zinc-300 px-4 py-2 text-sm font-semibold text-zinc-700 hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-900"
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        excerpt && <p className="mt-3 text-sm leading-6 text-zinc-600 dark:text-zinc-400">{excerpt}</p>
      )}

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
    </article>
  );
}
