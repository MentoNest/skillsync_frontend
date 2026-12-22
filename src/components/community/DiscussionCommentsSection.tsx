import AuthorAvatar from "./AuthorAvatar";

export type DiscussionComment = {
  id: string;
  author: { name: string; avatarSrc?: string | null };
  timestamp: string;
  body: string;
};

type DiscussionCommentsSectionProps = {
  comments: DiscussionComment[];
  className?: string;
};

export default function DiscussionCommentsSection({
  comments,
  className = "",
}: DiscussionCommentsSectionProps) {
  const count = comments.length;

  return (
    <section aria-labelledby="discussion-comments-heading" className={className}>
      <h2 id="discussion-comments-heading" className="text-lg font-semibold text-zinc-950 dark:text-zinc-50">
        Comments{" "}
        <span className="font-normal text-zinc-500 dark:text-zinc-400">
          ({count} {count === 1 ? "comment" : "comments"})
        </span>
      </h2>

      {count === 0 ? (
        <p className="mt-4 rounded-2xl border border-dashed border-zinc-300 bg-white p-8 text-center text-sm text-zinc-600 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-400">
          No comments yet. Be the first to share your thoughts.
        </p>
      ) : (
        <ul className="mt-4 space-y-4">
          {comments.map((comment) => (
            <li key={comment.id}>
              <article className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
                <div className="flex items-start gap-3">
                  <AuthorAvatar
                    name={comment.author.name}
                    src={comment.author.avatarSrc}
                    size="sm"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
                      <span className="font-medium text-zinc-900 dark:text-zinc-100">
                        {comment.author.name}
                      </span>
                      <span aria-hidden="true" className="text-zinc-400">
                        ·
                      </span>
                      <time className="text-zinc-500 dark:text-zinc-400">
                        {comment.timestamp}
                      </time>
                    </div>
                    <p className="mt-1 text-sm leading-6 break-words whitespace-pre-line text-zinc-700 dark:text-zinc-300">
                      {comment.body}
                    </p>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
