"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import type { Mentor } from "@/types/mentor";

export const MentorSearchBar = ({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) => (
  <input
    type="search"
    aria-label="Search mentors by name, skill or headline"
    placeholder="Search mentors"
    value={value}
    onChange={(e) => onChange(e.target.value)}
    className="w-full rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
  />
);

export default function MentorDiscovery({
  mentors,
  filters,
}: {
  mentors: Mentor[];
  filters?: ReactNode;
}) {
  const [query, setQuery] = useState("");
  const term = query.trim().toLowerCase();
  const results = mentors.filter((m) =>
    [m.name, m.headline, m.industry, ...m.skills].some((text) =>
      text.toLowerCase().includes(term),
    ),
  );

  return (
    <div className="grid gap-8 lg:grid-cols-[16rem_1fr]">
      <aside aria-label="Mentor filters">{filters}</aside>
      <section aria-label="Mentors" className="space-y-6">
        <MentorSearchBar value={query} onChange={setQuery} />
        <ul className="grid gap-4 sm:grid-cols-2">
          {results.map((m) => (
            <li
              key={m.id}
              className="rounded-xl border border-zinc-200 p-5 dark:border-zinc-800"
            >
              <Link href={`/mentors/${m.id}`} className="font-semibold">
                {m.name}
              </Link>
              <p>{m.headline}</p>
              <p className="text-sm">{m.skills.join(", ")}</p>
            </li>
          ))}
        </ul>
        <p role="status">
          {results.length === 0 && "No mentors match your search."}
        </p>
      </section>
    </div>
  );
}
