"use client";

import { useRef } from "react";

export type CommunityFeedTab = "trending" | "latest" | "my-posts";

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
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  return (
    <div role="tablist" aria-label="Community feed" aria-orientation="horizontal" className="flex flex-wrap gap-2 border-b border-zinc-200 dark:border-zinc-800">
      {tabs.map((tab, index) => {
        const active = tab.id === value;
        return (
          <button
            key={tab.id}
            ref={(element) => {
              tabRefs.current[index] = element;
            }}
            role="tab"
            type="button"
            aria-selected={active}
            aria-controls="community-panel"
            id={`community-tab-${tab.id}`}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(tab.id)}
            onKeyDown={(event) => {
              let nextIndex: number | undefined;
              if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
              if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
              if (event.key === "Home") nextIndex = 0;
              if (event.key === "End") nextIndex = tabs.length - 1;
              if (nextIndex === undefined) return;

              event.preventDefault();
              onChange(tabs[nextIndex].id);
              tabRefs.current[nextIndex]?.focus();
            }}
            className={`-mb-px rounded-t-lg px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 dark:focus-visible:outline-teal-300 ${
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
