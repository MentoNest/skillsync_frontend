'use client';

import { useState, type ReactNode } from 'react';
import Link from 'next/link';

export type DiscoverableMentor = { id: string; name: string; headline: string; skills: string[] };

export const MentorSearchBar = ({ value, onChange }: { value: string; onChange: (value: string) => void }) => (
  <input type="search" aria-label="Search mentors by name, skill or headline" placeholder="Search mentors" value={value} onChange={(e) => onChange(e.target.value)} className="w-full rounded-lg border px-4 py-2" />
);

export default function MentorDiscovery({ mentors, filters }: { mentors: DiscoverableMentor[]; filters?: ReactNode }) {
  const [query, setQuery] = useState('');
  const term = query.trim().toLowerCase();
  const results = mentors.filter((m) => [m.name, m.headline, ...m.skills].some((text) => text.toLowerCase().includes(term)));
  return (
    <div className="grid gap-8 lg:grid-cols-[16rem_1fr]">
      <aside aria-label="Mentor filters">{filters}</aside>
      <section aria-label="Mentors" className="space-y-6">
        <MentorSearchBar value={query} onChange={setQuery} />
        <ul className="grid gap-4 sm:grid-cols-2">
          {results.map((m) => (
            <li key={m.id} className="rounded-xl border p-5"><Link href={`/mentors/${m.id}`} className="font-semibold">{m.name}</Link><p>{m.headline}</p><p className="text-sm">{m.skills.join(', ')}</p></li>
          ))}
        </ul>
        <p role="status">{results.length === 0 && 'No mentors match your search.'}</p>
      </section>
    </div>
  );
}
