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
  params: Promise<{ id: string }>;
};

export default async function DiscussionPage({ params }: DiscussionPageProps) {
  const { id } = await params;
  const discussion = SAMPLE_DISCUSSIONS.find((d) => d.id === id);

  if (!discussion) {
    notFound();
  }

  const comments = SAMPLE_COMMENTS_BY_DISCUSSION_ID[discussion.id] ?? [];

  return (
    <main className="min-h-screen bg-zinc-50 px-6 py-16 dark:bg-black sm:py-20">
      <DiscussionViewTracker discussionId={discussion.id} category={discussion.category} />
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-8">
        <Link
          href="/community"
          className="text-sm font-semibold text-teal-700 hover:text-teal-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700 dark:focus-visible:outline-teal-300 dark:text-teal-300 dark:hover:text-teal-200"
        >
          <span aria-hidden="true">&larr;</span> Back to community
        </Link>

        <article aria-labelledby="discussion-title" className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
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
                <h1 id="discussion-title" className="mt-1 text-xl font-semibold text-zinc-950 dark:text-zinc-50">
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
          <div className="mt-4 flex gap-4 text-sm text-zinc-700 dark:text-zinc-300">
            <span>{discussion.likes} likes</span>
            <span>{discussion.replies} replies</span>
          </div>
          <DiscussionEngagementBar discussionId={discussion.id} title={discussion.title} likes={discussion.likes} />
        </article>

        <DiscussionCommentsSection comments={comments} />
        <DiscussionRepliesGate discussionId={discussion.id} />
      </div>
    </main>
  );
}
