type DiscussionMetadataProps = {
  timestamp: string;
  dateTime: string;
  category: string;
  likes: number;
  replies: number;
};

export default function DiscussionMetadata({
  timestamp,
  dateTime,
  category,
  likes,
  replies,
}: DiscussionMetadataProps) {
  return (
    <dl className="mt-4 flex flex-wrap items-center gap-3 text-sm text-zinc-600 dark:text-zinc-400">
      <div>
        <dt className="sr-only">Posted</dt>
        <dd>
          <time dateTime={dateTime}>{timestamp}</time>
        </dd>
      </div>
      <div>
        <dt className="sr-only">Category</dt>
        <dd>
          <span className="inline-flex items-center rounded-full bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
            {category}
          </span>
        </dd>
      </div>
      <div>
        <dt className="sr-only">Likes</dt>
        <dd>{likes} {likes === 1 ? "like" : "likes"}</dd>
      </div>
      <div>
        <dt className="sr-only">Replies</dt>
        <dd>{replies} {replies === 1 ? "reply" : "replies"}</dd>
      </div>
    </dl>
  );
}
