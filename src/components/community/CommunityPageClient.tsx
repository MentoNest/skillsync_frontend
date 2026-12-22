"use client";

import dynamic from "next/dynamic";
import { useCallback, useMemo, useState } from "react";
import { trackCommunityEvent } from "@/lib/analytics/community";
import { richTextToPlainText } from "@/lib/community/richText";
import CommunityDiscussions from "./CommunityDiscussions";
import CommunityHeroBanner from "./CommunityHeroBanner";
import { communityDiscussions, type CommunityDiscussion } from "./communityDiscussions";
import type { NewDiscussion } from "./StartDiscussionModal";
import type { UpcomingEvent } from "./UpcomingEventsWidget";

// Heavy, interaction-only UI: split into separate chunks and load on demand.
const StartDiscussionModal = dynamic(() => import("./StartDiscussionModal"), { ssr: false });
const UpcomingEventsWidget = dynamic(() => import("./UpcomingEventsWidget"), {
  loading: () => (
    <div
      aria-hidden="true"
      className="h-40 rounded-2xl border border-zinc-200 bg-white motion-safe:animate-pulse dark:border-zinc-800 dark:bg-zinc-950"
    />
  ),
});

const CATEGORIES = ["Mentorship", "Engineering", "Design", "Career"];

const EVENTS: UpcomingEvent[] = [
  {
    id: "evt-1",
    title: "Portfolio review live session",
    host: "Maya Chen",
    startsAt: "2027-01-16T16:00:00Z",
    registrationCount: 42,
  },
  {
    id: "evt-2",
    title: "System design office hours",
    host: "Jordan Rivera",
    startsAt: "2027-01-23T17:00:00Z",
    registrationCount: 27,
  },
];

const statClassName = "flex justify-between";

export default function CommunityPageClient() {
  const [discussions, setDiscussions] = useState<CommunityDiscussion[]>(communityDiscussions);
  const [modalOpen, setModalOpen] = useState(false);
  const [registeredIds, setRegisteredIds] = useState<string[]>([]);

  const openModal = useCallback(() => setModalOpen(true), []);
  const closeModal = useCallback(() => setModalOpen(false), []);

  const handlePublish = useCallback((draft: NewDiscussion) => {
    const now = new Date();
    const discussion: CommunityDiscussion = {
      id: `local-${now.getTime()}`,
      author: "You",
      title: draft.title,
      timestamp: "Just now",
      dateTime: now.toISOString(),
      category: draft.category,
      likes: 0,
      replies: 0,
      mine: true,
      excerpt: richTextToPlainText(draft.content),
    };
    setDiscussions((prev) => [discussion, ...prev]);
    trackCommunityEvent({
      name: "community_discussion_create",
      discussionId: discussion.id,
      category: draft.category,
      tagCount: draft.tags.length,
    });
  }, []);

  const handleRegister = useCallback((event: UpcomingEvent) => {
    setRegisteredIds((prev) => (prev.includes(event.id) ? prev : [...prev, event.id]));
    trackCommunityEvent({ name: "community_event_register", eventId: event.id, eventTitle: event.title });
  }, []);

  const stats = useMemo(
    () => ({
      discussions: discussions.length,
      replies: discussions.reduce((sum, d) => sum + d.replies, 0),
    }),
    [discussions],
  );

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-8">
      <CommunityHeroBanner
        title="Learn and grow together"
        description="Ask questions, share experiences, and connect with mentors and mentees."
        onStartDiscussion={openModal}
      />

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div id="community-feed">
          <CommunityDiscussions
            discussions={discussions}
            onStartDiscussion={openModal}
          />
        </div>
        <aside className="space-y-6" aria-label="Community sidebar">
          <section aria-labelledby="community-categories-heading" className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
            <h2 id="community-categories-heading" className="text-base font-semibold text-zinc-950 dark:text-zinc-50">Categories</h2>
            <ul className="mt-3 space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
              {CATEGORIES.map((category) => (
                <li key={category}>
                  <span className="inline-block rounded-full bg-zinc-100 px-3 py-1 dark:bg-zinc-900">{category}</span>
                </li>
              ))}
            </ul>
          </section>
          <UpcomingEventsWidget events={EVENTS} onRegister={handleRegister} registeredIds={registeredIds} />
          <section aria-labelledby="community-stats-heading" className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
            <h2 id="community-stats-heading" className="text-base font-semibold text-zinc-950 dark:text-zinc-50">Community Statistics</h2>
            <dl className="mt-3 space-y-2 text-sm">
              <div className={statClassName}>
                <dt className="text-zinc-700 dark:text-zinc-300">Discussions</dt>
                <dd className="font-medium text-zinc-900 dark:text-zinc-100">{stats.discussions}</dd>
              </div>
              <div className={statClassName}>
                <dt className="text-zinc-700 dark:text-zinc-300">Replies</dt>
                <dd className="font-medium text-zinc-900 dark:text-zinc-100">{stats.replies}</dd>
              </div>
            </dl>
          </section>
        </aside>
      </div>

      {modalOpen && (
        <StartDiscussionModal
          open={modalOpen}
          onClose={closeModal}
          onPublish={handlePublish}
          categories={CATEGORIES}
        />
      )}
    </div>
  );
}
