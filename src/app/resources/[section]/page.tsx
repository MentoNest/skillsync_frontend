'use client';

import { useEffect, useState } from 'react';
import { notFound, useParams } from 'next/navigation';

const SECTIONS: Record<string, { title: string; items: string[] }> = {
  tracks: { title: 'Learning Tracks', items: ['Frontend Development', 'Backend Development', 'Product Design'] },
  articles: { title: 'Articles', items: ['Finding the Right Mentor', 'Preparing for Interviews', 'Setting Career Goals'] },
};

export default function ResourceSectionPage() {
  const { section } = useParams<{ section: string }>();
  const [input, setInput] = useState('');
  const [query, setQuery] = useState('');
  useEffect(() => {
    const timer = setTimeout(() => setQuery(input.trim().toLowerCase()), 300);
    return () => clearTimeout(timer);
  }, [input]);
  if (!(section in SECTIONS)) notFound();
  const { title, items } = SECTIONS[section];
  const results = items.filter((item) => item.toLowerCase().includes(query));
  return (
    <section aria-labelledby="section-title" className="mx-auto max-w-6xl space-y-6 px-4 py-10">
      <h1 id="section-title" className="text-3xl font-bold">{title}</h1>
      <input type="search" aria-label={`Search ${title}`} value={input} onChange={(e) => setInput(e.target.value)} className="w-full rounded-lg border px-4 py-2" />
      <ul className="grid gap-6 lg:grid-cols-3">{results.map((item) => <li key={item} className="rounded-xl border p-5">{item}</li>)}</ul>
      <p role="status">{results.length === 0 && 'No matching resources found.'}</p>
    </section>
  );
}
