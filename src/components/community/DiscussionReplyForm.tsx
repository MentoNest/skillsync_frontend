"use client";

import { useId, useState, type FormEvent } from "react";
import { trackCommunityEvent } from "@/lib/analytics/community";
import AuthorAvatar from "./AuthorAvatar";

type Reply = { id: string; body: string };

type Props = {
  discussionId: string;
};

export default function DiscussionReplyForm({ discussionId }: Props) {
  const fieldId = useId();
  const [body, setBody] = useState("");
  const [replies, setReplies] = useState<Reply[]>([]);
  const [status, setStatus] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = body.trim();
    if (!trimmed) return;
    trackCommunityEvent({ name: "community_discussion_reply", discussionId, length: trimmed.length });
    setReplies((prev) => [...prev, { id: `local-${Date.now()}`, body: trimmed }]);
    setBody("");
    setStatus("Reply posted.");
  }

  return (
    <section aria-labelledby={`${fieldId}-heading`} className="space-y-4">
      <h2 id={`${fieldId}-heading`} className="sr-only">
        Your replies
      </h2>
      {replies.length > 0 && (
        <ul className="space-y-4">
          {replies.map((reply) => (
            <li
              key={reply.id}
              className="flex items-start gap-3 rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950"
            >
              <AuthorAvatar name="You" size="sm" />
              <p className="min-w-0 flex-1 text-sm leading-6 break-words whitespace-pre-line text-zinc-700 dark:text-zinc-300">
                {reply.body}
              </p>
            </li>
          ))}
        </ul>
      )}
      <form onSubmit={handleSubmit} aria-label="Add a reply" className="flex flex-col items-start gap-3">
        <label htmlFor={fieldId} className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
          Add a reply
        </label>
        <textarea
          id={fieldId}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          rows={3}
          className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
        />
        <button
          type="submit"
          disabled={!body.trim()}
          className="inline-flex items-center rounded-lg bg-teal-700 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-600 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 dark:focus-visible:outline-teal-300"
        >
          Post reply
        </button>
        <p role="status" className="sr-only">
          {status}
        </p>
      </form>
    </section>
  );
}
