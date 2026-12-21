"use client";

import { useMemo, useState } from "react";
import CommunityFeedTabs, { type CommunityFeedTab } from "@/components/community/CommunityFeedTabs";
import DiscussionFeed from "@/components/community/DiscussionFeed";

type Discussion = {
  id: string;
  author: string;
  title: string;
  timestamp: string;
  category: string;
  likes: number;
  replies: number;
  trending?: boolean;
  mine?: boolean;
};

const DISCUSSIONS: Discussion[] = [
  { id: "1", author: "Maya Chen", title: "How do you structure your first mentorship session?", timestamp: "2h ago", category: "Mentorship", likes: 24, replies: 8, trending: true },
  { id: "2", author: "Jordan Rivera", title: "Best resources for system design practice", timestamp: "5h ago", category: "Engineering", likes: 18, replies: 12, trending: true },
  { id: "3", author: "Aisha Patel", title: "Sharing my career transition roadmap", timestamp: "1d ago", category: "Career", likes: 9, replies: 3, mine: true },
  { id: "4", author: "Lina Park", title: "What makes a portfolio feel senior?", timestamp: "3h ago", category: "Design", likes: 14, replies: 5, trending: true },
];

const CATEGORIES = ["Mentorship", "Engineering", "Design", "Career"] as const;

export default function CommunityPage() {
  const [tab, setTab] = useState<CommunityFeedTab>("trending");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  const items = useMemo(() => {
    let list = DISCUSSIONS;
    if (tab === "trending") list = list.filter((d) => d.trending);
    if (tab === "my-posts") list = list.filter((d) => d.mine);
    if (selectedCategories.length > 0) {
      list = list.filter((d) => selectedCategories.includes(d.category));
    }
    return list;
  }, [tab, selectedCategories]);

  function toggleCategory(category: string) {
    setSelectedCategories((prev) =>
      prev.includes(category) ? prev.filter((c) => c !== category) : [...prev, category],
    );
  }

  return (
    <main className="min-h-screen bg-zinc-50 px-6 py-16 dark:bg-black sm:py-20">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8">
        <section className="overflow-hidden rounded-3xl bg-gradient-to-r from-teal-700 via-teal-600 to-emerald-500 px-6 py-10 text-white shadow-sm sm:px-10">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-50/90">Community</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Learn and grow together</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-teal-50/90">Ask questions, share experiences, and connect with mentors and mentees.</p>
        </section>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <section aria-label="Community feed" className="space-y-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <CommunityFeedTabs value={tab} onChange={setTab} />
              {selectedCategories.length > 0 && (
                <p className="text-sm text-zinc-600 dark:text-zinc-400" aria-live="polite">
                  Filtered by {selectedCategories.length} {selectedCategories.length === 1 ? "category" : "categories"}
                </p>
              )}
            </div>
            <div id={`community-panel-${tab}`} role="tabpanel" aria-labelledby={`community-tab-${tab}`}>
              <DiscussionFeed>
                {items.length > 0 ? items.map((d) => (
                  <article key={d.id} className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-sm text-zinc-500 dark:text-zinc-400"><span className="font-medium text-zinc-800 dark:text-zinc-200">{d.author}</span> · {d.timestamp}</p>
                      <span className="rounded-full bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">{d.category}</span>
                    </div>
                    <h2 className="mt-2 text-base font-semibold text-zinc-950 dark:text-zinc-50">{d.title}</h2>
                    <div className="mt-4 flex gap-4 text-sm text-zinc-600 dark:text-zinc-400">
                      <span>{d.likes} likes</span>
                      <span>{d.replies} replies</span>
                    </div>
                  </article>
                )) : (
                  <p className="rounded-2xl border border-dashed border-zinc-300 bg-white p-8 text-center text-sm text-zinc-600 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-400">No discussions match the selected filters.</p>
                )}
              </DiscussionFeed>
            </div>
          </section>

          <aside className="space-y-6" aria-label="Community sidebar">
            <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-base font-semibold text-zinc-950 dark:text-zinc-50">Categories</h2>
                {selectedCategories.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setSelectedCategories([])}
                    className="text-sm font-medium text-teal-700 hover:text-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 dark:text-teal-300 dark:hover:text-teal-200"
                  >
                    Clear
                  </button>
                )}
              </div>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">Select one or more categories to filter discussions.</p>
              <ul className="mt-3 flex flex-wrap gap-2" aria-label="Discussion categories">
                {CATEGORIES.map((category) => {
                  const active = selectedCategories.includes(category);
                  return (
                    <li key={category}>
                      <button
                        type="button"
                        aria-pressed={active}
                        onClick={() => toggleCategory(category)}
                        className={`rounded-full px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${
                          active
                            ? "bg-teal-700 text-white dark:bg-teal-500 dark:text-zinc-950"
                            : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
                        }`}
                      >
                        {category}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
            <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
              <h2 className="text-base font-semibold text-zinc-950 dark:text-zinc-50">Upcoming Events</h2>
              <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">No upcoming events. Check back soon.</p>
            </div>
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
    </main>
  );
}
