"use client";

import StartDiscussionButton from "./StartDiscussionButton";

type Props = {
  title: string;
  message: string;
  onStartDiscussion: () => void;
};

export default function CommunityEmptyState({
  title,
  message,
  onStartDiscussion,
}: Props) {
  return (
    <section
      aria-labelledby="community-empty-state-title"
      aria-describedby="community-empty-state-message"
      className="rounded-2xl border border-dashed border-zinc-300 bg-white px-5 py-8 text-center dark:border-zinc-700 dark:bg-zinc-950 sm:px-8 sm:py-12"
    >
      <svg
        className="mx-auto h-12 w-12 text-teal-700 dark:text-teal-300"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
        />
      </svg>
      <h3
        id="community-empty-state-title"
        className="mt-4 text-lg font-semibold text-zinc-950 dark:text-zinc-50"
      >
        {title}
      </h3>
      <p
        id="community-empty-state-message"
        role="status"
        className="mx-auto mt-2 max-w-md text-sm leading-6 text-zinc-600 dark:text-zinc-400"
      >
        {message}
      </p>
      <StartDiscussionButton
        onClick={onStartDiscussion}
        focusRing="teal"
        className="mt-6 bg-teal-700 text-white hover:bg-teal-800 dark:bg-teal-300 dark:text-zinc-950 dark:hover:bg-teal-200"
      />
    </section>
  );
}
