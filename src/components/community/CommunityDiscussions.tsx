"use client";

import { useMemo, useState } from "react";
import CommunityFeedTabs, { type CommunityFeedTab } from "./CommunityFeedTabs";
import DiscussionCard from "./DiscussionCard";
import DiscussionFeed from "./DiscussionFeed";
import type { CommunityDiscussion } from "./communityDiscussions";

type Props = {
  discussions: CommunityDiscussion[];
};

export default function CommunityDiscussions({ discussions }: Props) {
  const [tab, setTab] = useState<CommunityFeedTab>("trending");
  const items = useMemo(() => {
    if (tab === "trending") return discussions.filter((discussion) => discussion.trending);
    if (tab === "my-posts") return discussions.filter((discussion) => discussion.mine);
    return discussions;
  }, [discussions, tab]);

  return (
    <section aria-label="Community feed" className="space-y-6">
      <CommunityFeedTabs value={tab} onChange={setTab} />
      <div
        id="community-panel"
        role="tabpanel"
        aria-labelledby={`community-tab-${tab}`}
        tabIndex={0}
        className="rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700"
      >
        <DiscussionFeed>
          {items.length > 0 ? items.map((discussion) => (
            <DiscussionCard
              key={discussion.id}
              id={discussion.id}
              title={discussion.title}
              href={discussion.id.startsWith("local-") ? undefined : `/community/${discussion.id}`}
              author={{ name: discussion.author }}
              timestamp={discussion.timestamp}
              dateTime={discussion.dateTime}
              category={discussion.category}
              likes={discussion.likes}
              replies={discussion.replies}
              isTrending={discussion.trending}
              excerpt={discussion.excerpt}
            />
          )) : (
            <p className="rounded-2xl border border-dashed border-zinc-300 bg-white p-8 text-center text-sm text-zinc-600 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-400">
              No discussions yet.
            </p>
          )}
        </DiscussionFeed>
      </div>
    </section>
  );
}
