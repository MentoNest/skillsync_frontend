"use client";

import { useEffect } from "react";
import { trackCommunityEvent } from "@/lib/analytics/community";

type Props = {
  discussionId: string;
  category?: string;
};

/** Renders nothing; records a single discussion view on mount. */
export default function DiscussionViewTracker({ discussionId, category }: Props) {
  useEffect(() => {
    trackCommunityEvent({ name: "community_discussion_view", discussionId, category });
  }, [discussionId, category]);

  return null;
}
