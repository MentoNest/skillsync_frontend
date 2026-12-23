import Link from "next/link";
import { notFound } from "next/navigation";
import AuthorAvatar from "@/components/community/AuthorAvatar";
import DiscussionCommentsSection from "@/components/community/DiscussionCommentsSection";
import DiscussionEngagementBar from "@/components/community/DiscussionEngagementBar";
import {
  DiscussionModerationBadges,
  DiscussionRepliesGate,
} from "@/components/community/DiscussionModerationStatus";
import DiscussionViewTracker from "@/components/community/DiscussionViewTracker";
import {
  SAMPLE_COMMENTS_BY_DISCUSSION_ID,
  SAMPLE_DISCUSSIONS,
} from "@/lib/community/sampleData";

type DiscussionPageProps = {
  params: Promise<{ discussionId: string }>;
};

export default async function DiscussionPage({ params }: DiscussionPageProps) {
  const { discussionId } = await params;
  const discussion = SAMPLE_DISCUSSIONS.find((item) => item.id === discussionId);

  if (!discussion) {
    notFound();
  }

  const comments = SAMPLE_COMMENTS_BY_DISCUSSION_ID[discussion.id] ?? [];
  const relatedDiscussions = SAMPLE_DISCUSSIONS
    .filter((item) => item.id !== discussion.id)
    .sort(
      (a, b) =>
        Number(b.category === discussion.category) -
        Number(a.category === discussion.category),
    );

  return (
    <main className="min-h-screen bg-zinc-50 px-6 py-16 dark:bg-black sm:py-20">
      <DiscussionViewTracker
        discussionId={discussion.id}
        category={discussion.category}
      />
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-8">
        <Link
          href="/community"
          className="text-sm font-semibold text-teal-700 hover:text-teal-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700 dark:text-teal-300 dark:hover:text-teal-200"
        >
          <span aria-hidden="true">&larr;</span> Back to community
        </Link>

        <article
          aria-labelledby="discussion-title"
          className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex min-w-0 items-start gap-3">
              <AuthorAvatar name={discussion.author} size="md" />
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
                  <span className="font-medium text-zinc-900 dark:text-zinc-100">
                    {discussion.author}
                  </span>
                  <span aria-hidden="true" className="text-zinc-400">
                    ·
                  </span>
                  <time className="text-zinc-500 dark:text-zinc-400">
                    {discussion.timestamp}
                  </time>
                </div>
                <h1
                  id="discussion-title"
                  className="mt-1 text-xl font-semibold text-zinc-950 dark:text-zinc-50"
                >
                  {discussion.title}
                </h1>
              </div>
            </div>
            <span className="inline-flex shrink-0 items-center rounded-full bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
              {discussion.category}
            </span>
          </div>

          <div className="mt-3">
            <DiscussionModerationBadges discussionId={discussion.id} />
          </div>
          <p className="mt-4 whitespace-pre-line text-sm leading-7 text-zinc-700 dark:text-zinc-300">
            {discussion.body}
          </p>
          <div className="mt-4 flex gap-4 text-sm text-zinc-700 dark:text-zinc-300">
            <span>{discussion.likes} likes</span>
            <span>{discussion.replies} replies</span>
          </div>
          <DiscussionEngagementBar
            discussionId={discussion.id}
            title={discussion.title}
          />
        </article>

        <DiscussionCommentsSection comments={comments} />
        <DiscussionRepliesGate discussionId={discussion.id} />

        <section aria-labelledby="related-discussions-heading">
          <h2
            id="related-discussions-heading"
            className="text-lg font-semibold text-zinc-950 dark:text-zinc-50"
          >
            Related discussions
          </h2>
          {relatedDiscussions.length > 0 ? (
            <ul className="mt-4 space-y-3">
              {relatedDiscussions.map((related) => (
                <li key={related.id}>
                  <Link
                    href={`/community/discussions/${encodeURIComponent(related.id)}`}
                    className="block rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition-colors hover:border-teal-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-teal-700 dark:focus-visible:outline-teal-300"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-semibold text-zinc-950 dark:text-zinc-50">
                        {related.title}
                      </h3>
                      <span className="rounded-full bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
                        {related.category}
                      </span>
                    </div>
                    <p className="mt-2 line-clamp-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                      {related.body}
                    </p>
                    <p className="mt-3 text-xs text-zinc-500 dark:text-zinc-400">
                      By {related.author} · {related.replies} replies
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 rounded-2xl border border-dashed border-zinc-300 bg-white p-6 text-sm text-zinc-600 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-400">
              No related discussions yet.
            </p>
          )}
        </section>
      </div>
    </main>
  );
}
