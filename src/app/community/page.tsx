import CommunityDiscussionFeedClient from "@/components/community/CommunityDiscussionFeedClient";

import Link from "next/link";
import { useMemo, useState } from "react";
import CommunityFeedTabs, { type CommunityFeedTab } from "@/components/community/CommunityFeedTabs";
import DiscussionFeed from "@/components/community/DiscussionFeed";
import { SAMPLE_DISCUSSIONS as DISCUSSIONS } from "@/lib/community/sampleData";

// Sample data until an events API exists; replace with fetched events.
const SAMPLE_EVENTS: UpcomingEvent[] = [
  { id: "mentor-kickoff", title: "Mentorship Kickoff: Setting Goals Together", host: "Maya Chen", startsAt: "2027-01-16T16:00:00Z", registrationCount: 48 },
  { id: "system-design", title: "System Design Practice Session", host: "Jordan Rivera", startsAt: "2027-02-06T17:00:00Z", registrationCount: 32 },
  { id: "career-panel", title: "Career Transition Panel with Alumni Mentors", host: "Aisha Patel", startsAt: "2027-02-20T15:00:00Z", registrationCount: 1 },
  { id: "portfolio-review", title: "Portfolio Review Office Hours", host: "Sam Okafor", startsAt: "2027-03-13T16:00:00Z", registrationCount: 17 },
];

export default function CommunityPage() {
  const [tab, setTab] = useState<CommunityFeedTab>("trending");
  const [registeredEventIds, setRegisteredEventIds] = useState<string[]>([]);
  const events = useMemo(
    () =>
      SAMPLE_EVENTS.map((event) =>
        registeredEventIds.includes(event.id)
          ? { ...event, registrationCount: event.registrationCount + 1 }
          : event,
      ),
    [registeredEventIds],
  );
  const items = useMemo(() => {
    if (tab === "trending") return discussions.filter((d) => d.trending);
    if (tab === "my-posts") return discussions.filter((d) => d.mine);
    return discussions;
  }, [tab, discussions]);

  function handlePublish(discussion: NewDiscussion) {
    setDiscussions((prev) => [
      {
        id: `new-${Date.now()}`,
        author: "You",
        title: discussion.title,
        timestamp: "Just now",
        category: discussion.category,
        likes: 0,
        replies: 0,
        mine: true,
        content: discussion.content,
        tags: discussion.tags,
      },
      ...prev,
    ]);
    setTab("latest");
  }

  return (
    <main className="min-h-screen bg-zinc-50 px-6 py-16 dark:bg-black sm:py-20">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8">
        <section className="overflow-hidden rounded-3xl bg-gradient-to-r from-teal-700 via-teal-600 to-emerald-500 px-6 py-10 text-white shadow-sm sm:px-10">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-50/90">Community</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Learn and grow together</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-teal-50/90">Ask questions, share experiences, and connect with mentors and mentees.</p>
          <div className="mt-6">
            <StartDiscussionButton aria-haspopup="dialog" onClick={() => setModalOpen(true)} />
          </div>
        </section>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <section aria-label="Community feed" className="space-y-6">
            <CommunityFeedTabs value={tab} onChange={setTab} />
            <div id={`community-panel-${tab}`} role="tabpanel" aria-labelledby={`community-tab-${tab}`}>
              <DiscussionFeed>
                {items.length > 0 ? items.map((d) => (
                  <article key={d.id} className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-sm text-zinc-500 dark:text-zinc-400"><span className="font-medium text-zinc-800 dark:text-zinc-200">{d.author}</span> ? {d.timestamp}</p>
                      <span className="rounded-full bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">{d.category}</span>
                    </div>
                    <h2 className="mt-2 text-base font-semibold text-zinc-950 dark:text-zinc-50">
                      <Link href={`/community/${d.id}`} className="hover:text-teal-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 dark:hover:text-teal-300">{d.title}</Link>
                    </h2>
                    <div className="mt-4 flex gap-4 text-sm text-zinc-600 dark:text-zinc-400">
                      <span>{d.likes} likes</span>
                      <span>{d.replies} replies</span>
                    </div>
                  )}
                </DiscussionFeed>
              )}
            </div>
          </section>

          <aside className="space-y-6" aria-label="Community sidebar">
            <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
              <h2 className="text-base font-semibold text-zinc-950 dark:text-zinc-50">Categories</h2>
              <ul className="mt-3 space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
                {CATEGORIES.map((c) => <li key={c}><span className="inline-block rounded-full bg-zinc-100 px-3 py-1 dark:bg-zinc-900">{c}</span></li>)}
              </ul>
            </div>
            <UpcomingEventsWidget
              events={events}
              registeredIds={registeredEventIds}
              onRegister={(event) =>
                setRegisteredEventIds((ids) =>
                  ids.includes(event.id) ? ids : [...ids, event.id],
                )
              }
            />
            <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
              <h2 className="text-base font-semibold text-zinc-950 dark:text-zinc-50">Community Statistics</h2>
              <dl className="mt-3 space-y-2 text-sm">
                <div className="flex justify-between"><dt className="text-zinc-600 dark:text-zinc-400">Members</dt><dd className="font-medium text-zinc-900 dark:text-zinc-100">1,248</dd></div>
                <div className="flex justify-between"><dt className="text-zinc-600 dark:text-zinc-400">Discussions</dt><dd className="font-medium text-zinc-900 dark:text-zinc-100">326</dd></div>
                <div className="flex justify-between"><dt className="text-zinc-600 dark:text-zinc-400">Replies</dt><dd className="font-medium text-zinc-900 dark:text-zinc-100">2,140</dd></div>
              </dl>
            </div>
          </aside>
        </div>
      </div>

      <StartDiscussionModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onPublish={handlePublish}
        categories={CATEGORIES}
      />
    </main>
  );
}

export default function CommunityPage() {
  return (
    <CommunityProvider
      initialState={{ discussions: DISCUSSIONS, categories: CATEGORIES, events: EVENTS }}
    >
      <CommunityPageContent />
    </CommunityProvider>
  );
}
