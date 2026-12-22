"use client";

import type { CommunityTab } from "@/types/community";

export type CommunityFeedTab = CommunityTab;

type Props = {
  value: CommunityFeedTab;
  onChange: (tab: CommunityFeedTab) => void;
};

const tabs: { id: CommunityFeedTab; label: string }[] = [
  { id: "trending", label: "Trending" },
  { id: "latest", label: "Latest" },
  { id: "my-posts", label: "My Posts" },
];

export default function CommunityFeedTabs({ value, onChange }: Props) {
  return (
    <div role="tablist" aria-label="Community feed" className="flex flex-wrap gap-2 border-b border-zinc-200 dark:border-zinc-800">
      {tabs.map((tab) => {
        const active = tab.id === value;
        return (
          <button
            key={tab.id}
            role="tab"
            type="button"
            aria-selected={active}
            aria-controls={`community-panel-${tab.id}`}
            id={`community-tab-${tab.id}`}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(tab.id)}
            className={`-mb-px rounded-t-lg px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${
              active
                ? "border-b-2 border-teal-700 text-teal-700 dark:border-teal-400 dark:text-teal-300"
                : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
