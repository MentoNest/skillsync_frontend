"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import MentorCard from "@/components/mentors/MentorCard";
import { MentorCardSkeletonGrid } from "@/components/mentors/MentorCardSkeleton";
import MentorFilterSidebar from "@/components/mentors/MentorFilterSidebar";
import type { ExperienceLevel, Mentor } from "@/lib/mentors";
import { trackMentorDiscoveryEvent } from "@/lib/analytics/mentorDiscovery";

type MentorDirectoryProps = {
  mentors: Mentor[];
  isLoading?: boolean;
  skeletonCount?: number;
};

export default function MentorDirectory({
  mentors,
  isLoading = false,
  skeletonCount = 6,
}: MentorDirectoryProps) {
  const [query, setQuery] = useState("");
  const [selectedIndustries, setSelectedIndustries] = useState<string[]>([]);
  const [selectedExpertise, setSelectedExpertise] = useState<string[]>([]);
  const [selectedExperience, setSelectedExperience] = useState<ExperienceLevel | null>(null);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [showCompare, setShowCompare] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => {
      if (query.trim()) trackMentorDiscoveryEvent({ name: "mentor_search", query: query.trim() });
    }, 400);
    return () => window.clearTimeout(t);
  }, [query]);

  const filteredMentors = useMemo(() => {
    const term = query.trim().toLowerCase();
    return mentors.filter((mentor) => {
      const matchesQuery = !term || [mentor.name, mentor.role ?? mentor.headline, mentor.bio, mentor.industry, ...mentor.skills].some((value) => value.toLowerCase().includes(term));
      const matchesIndustry = selectedIndustries.length === 0 || selectedIndustries.includes(mentor.industry);
      const matchesExpertise = selectedExpertise.length === 0 || selectedExpertise.some((skill) => mentor.skills.some((mentorSkill) => mentorSkill.toLowerCase() === skill.toLowerCase()));
      const matchesExperience = selectedExperience === null || mentor.experienceLevel === selectedExperience;
      return matchesQuery && matchesIndustry && matchesExpertise && matchesExperience;
    });
  }, [mentors, query, selectedIndustries, selectedExpertise, selectedExperience]);

  const clearAll = useCallback(() => {
    setQuery("");
    setSelectedIndustries([]);
    setSelectedExpertise([]);
    setSelectedExperience(null);
  }, []);

  const toggleCompare = (mentorId: string) => {
    setCompareIds((prev) => {
      const selected = !prev.includes(mentorId);
      const next = selected ? [...prev, mentorId].slice(-3) : prev.filter((id) => id !== mentorId);
      trackMentorDiscoveryEvent({ name: "mentor_compare_toggle", mentorId, selected });
      return next;
    });
  };

  const compared = mentors.filter((m) => compareIds.includes(m.id));

  return (
    <div className="grid gap-8 lg:grid-cols-[18rem_1fr]">
      <MentorFilterSidebar
        selectedIndustries={selectedIndustries}
        selectedExpertise={selectedExpertise}
        selectedExperience={selectedExperience}
        onIndustryChange={(v) => { setSelectedIndustries(v); trackMentorDiscoveryEvent({ name: "mentor_filter_change", filter: "industry", values: v }); }}
        onExpertiseChange={(v) => { setSelectedExpertise(v); trackMentorDiscoveryEvent({ name: "mentor_filter_change", filter: "expertise", values: v }); }}
        onExperienceChange={(v) => { setSelectedExperience(v); trackMentorDiscoveryEvent({ name: "mentor_filter_change", filter: "experience", values: v ? [v] : [] }); }}
        onClearAll={clearAll}
      />

      <section aria-label="Mentor results" className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="w-full max-w-xl">
            <label htmlFor="mentor-search" className="mb-2 block text-sm font-medium text-zinc-700 dark:text-zinc-300">Search mentors</label>
            <input id="mentor-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by name, skill, role, or industry" className="w-full rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100" />
          </div>
          <div className="flex items-center gap-3">
            <p className="text-sm text-zinc-600 dark:text-zinc-400" aria-live="polite">
              {isLoading
                ? "Loading mentors..."
                : `${filteredMentors.length} ${filteredMentors.length === 1 ? "mentor" : "mentors"} found`}
            </p>
            {!isLoading && compareIds.length > 0 && (
              <button type="button" onClick={() => { setShowCompare(true); trackMentorDiscoveryEvent({ name: "mentor_compare_open", mentorIds: compareIds }); }} className="rounded-full bg-teal-700 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 dark:bg-teal-500 dark:text-zinc-950">
                Compare ({compareIds.length})
              </button>
            )}
          </div>
        </div>

        {isLoading ? (
          <MentorCardSkeletonGrid
            count={skeletonCount}
            columnsClassName="grid-cols-1 md:grid-cols-2 xl:grid-cols-3"
            label="Loading mentors"
            renderItemFooter={() => (
              <div className="flex h-5 items-center gap-2">
                <div className="h-4 w-4 rounded border border-zinc-200 bg-zinc-100 motion-safe:animate-pulse dark:border-zinc-800 dark:bg-zinc-900" />
                <div className="h-3.5 w-16 rounded-md bg-zinc-100 motion-safe:animate-pulse dark:bg-zinc-900" />
              </div>
            )}
          />
        ) : filteredMentors.length > 0 ? (
          <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3" aria-label="Mentor cards">
            {filteredMentors.map((mentor) => (
              <li key={mentor.id} className="flex h-full flex-col space-y-3">
                <div className="flex-1" onClickCapture={() => trackMentorDiscoveryEvent({ name: "mentor_profile_click", mentorId: mentor.id, mentorName: mentor.name })}>
                  <MentorCard mentor={mentor} />
                </div>
                <label className="inline-flex items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300">
                  <input type="checkbox" checked={compareIds.includes(mentor.id)} onChange={() => toggleCompare(mentor.id)} className="h-4 w-4 rounded border-zinc-300 text-teal-700 focus:ring-2 focus:ring-teal-700" />
                  Compare
                </label>
              </li>
            ))}
          </ul>
        ) : (
          <div className="rounded-2xl border border-dashed border-zinc-300 bg-white p-8 text-center dark:border-zinc-700 dark:bg-zinc-950" role="status">
            <p className="text-base font-medium text-zinc-900 dark:text-zinc-100">No mentors match your filters.</p>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">Try adjusting or clearing your filters to see more results.</p>
            <button type="button" onClick={clearAll} className="mt-4 inline-flex items-center justify-center rounded-full bg-teal-700 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-800 dark:bg-teal-500 dark:text-zinc-950 dark:hover:bg-teal-400">Clear filters</button>
          </div>
        )}

        {showCompare && compared.length > 0 && (
          <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Compare mentors">
            <button type="button" className="absolute inset-0 bg-black/40" aria-label="Close comparison" onClick={() => setShowCompare(false)} />
            <div className="absolute inset-x-0 bottom-0 max-h-[80vh] overflow-auto rounded-t-2xl bg-white p-6 shadow-xl dark:bg-zinc-950">
              <div className="mb-4 flex items-center justify-between gap-4">
                <h2 className="text-lg font-semibold text-zinc-950 dark:text-zinc-50">Compare mentors</h2>
                <button type="button" onClick={() => setShowCompare(false)} className="rounded-md px-2 py-1 text-sm font-semibold text-zinc-700 hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 dark:text-zinc-200 dark:hover:bg-zinc-900">Close</button>
              </div>
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {compared.map((m) => (
                  <div key={m.id} className="rounded-xl border border-zinc-200 p-4 dark:border-zinc-800">
                    <p className="font-semibold text-zinc-950 dark:text-zinc-50">{m.name}</p>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400">{m.headline ?? m.role}</p>
                    <dl className="mt-3 space-y-1 text-sm">
                      <div className="flex justify-between gap-3"><dt className="text-zinc-500">Industry</dt><dd className="text-zinc-900 dark:text-zinc-100">{m.industry}</dd></div>
                      <div className="flex justify-between gap-3"><dt className="text-zinc-500">Experience</dt><dd className="text-zinc-900 dark:text-zinc-100">{m.experienceLevel}</dd></div>
                      <div className="flex justify-between gap-3"><dt className="text-zinc-500">Availability</dt><dd className="text-zinc-900 dark:text-zinc-100">{m.availability}</dd></div>
                      <div className="flex justify-between gap-3"><dt className="text-zinc-500">Rate</dt><dd className="text-zinc-900 dark:text-zinc-100">{m.hourlyRate ? `$${m.hourlyRate}/hr` : "?"}</dd></div>
                    </dl>
                    <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">{m.skills.join(", ")}</p>
                    <Link href={`/mentors/${m.id}`} className="mt-3 inline-block text-sm font-semibold text-teal-700 hover:text-teal-800 dark:text-teal-300">View profile</Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
