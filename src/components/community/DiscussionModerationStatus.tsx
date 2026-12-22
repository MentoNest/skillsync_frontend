"use client";

import { useModeration } from "@/lib/community/moderation";
import DiscussionReplyForm from "./DiscussionReplyForm";
import { LockedBadge, PinnedBadge } from "./ModerationBadges";

/** Pinned / locked badges for a discussion, driven by moderation state. */
export function DiscussionModerationBadges({ discussionId }: { discussionId: string }) {
  const { state } = useModeration();
  const pinned = state.pinnedIds.includes(discussionId);
  const locked = state.lockedIds.includes(discussionId);
  if (!pinned && !locked) return null;
  return (
    <div className="flex flex-wrap gap-2">
      {pinned && <PinnedBadge />}
      {locked && <LockedBadge />}
    </div>
  );
}

/** Reply form, or a locked notice when moderators have locked the discussion. */
export function DiscussionRepliesGate({ discussionId }: { discussionId: string }) {
  const { state } = useModeration();
  if (state.lockedIds.includes(discussionId)) {
    return (
      <p
        role="note"
        className="flex items-center gap-2 rounded-2xl border border-zinc-300 bg-zinc-100 p-4 text-sm text-zinc-800 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200"
      >
        <LockedBadge />
        This discussion has been locked by a moderator. New replies are disabled.
      </p>
    );
  }
  return <DiscussionReplyForm discussionId={discussionId} />;
}
