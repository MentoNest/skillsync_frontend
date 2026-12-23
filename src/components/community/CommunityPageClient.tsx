"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { trackCommunityEvent } from "@/lib/analytics/community";
import { richTextToPlainText } from "@/lib/community/richText";
import { createCommunityDiscussion } from "@/lib/community/api";
import { useAuth } from "@/lib/auth/useAuth";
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
  const { accessToken, user } = useAuth();
  const [discussions, setDiscussions] = useState<CommunityDiscussion[]>(communityDiscussions);
  const [modalOpen, setModalOpen] = useState(false);
  const [registeredIds, setRegisteredIds] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const successTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (successTimerRef.current) clearTimeout(successTimerRef.current);
    };
  }, []);

  const openModal = useCallback(() => {
    setSubmitError(null);
    setModalOpen(true);
  }, []);
  const closeModal = useCallback(() => setModalOpen(false), []);

  const handlePublish = useCallback(
    async (draft: NewDiscussion) => {
      setIsSubmitting(true);
      setSubmitError(null);

      try {
        const created = await createCommunityDiscussion(
          {
            title: draft.title,
            category: draft.category,
            content: draft.content,
            tags: draft.tags,
          },
          { accessToken },
        );

        const discussion: CommunityDiscussion = {
          id: created.id ?? `local-${Date.now()}`,
          author: (typeof created.author === "object" && created.author !== null
            ? (created.author as { name: string }).name
            : typeof created.author === "string"
              ? created.author
              : null) ?? user?.name ?? "You",
          title: created.title ?? draft.title,
          timestamp: "Just now",
          dateTime: created.createdAt ?? new Date().toISOString(),
          category: created.category ?? draft.category,
          likes: created.likes ?? 0,
          replies: created.replies ?? 0,
          mine: true,
          excerpt: created.excerpt ?? richTextToPlainText(draft.content),
        };

        setDiscussions((prev) => [discussion, ...prev]);

        trackCommunityEvent({
          name: "community_discussion_create",
          discussionId: discussion.id,
          category: draft.category,
          tagCount: draft.tags.length,
        });

        closeModal();

        if (successTimerRef.current) clearTimeout(successTimerRef.current);
        setSuccessMessage("Your discussion was published successfully.");
        successTimerRef.current = setTimeout(() => setSuccessMessage(null), 5000);
      } catch (error) {
        setSubmitError(
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again.",
        );
      } finally {
        setIsSubmitting(false);
      }
    },
    [accessToken, user, closeModal],
  );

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

      {successMessage && (
        <div
          role="status"
          aria-live="polite"
          className="flex items-center justify-between gap-4 rounded-2xl border border-teal-200 bg-teal-50 px-5 py-4 text-sm text-teal-800 dark:border-teal-800 dark:bg-teal-950/40 dark:text-teal-200"
        >
          <span className="font-medium">{successMessage}</span>
          <button
            type="button"
            aria-label="Dismiss"
            onClick={() => setSuccessMessage(null)}
            className="shrink-0 rounded-full p-1 hover:bg-teal-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 dark:hover:bg-teal-900"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
      )}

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
          isSubmitting={isSubmitting}
          submitError={submitError}
        />
      )}
    </div>
  );
}
