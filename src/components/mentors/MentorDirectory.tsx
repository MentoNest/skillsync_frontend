"use client";

import { useCallback, useMemo, useState } from "react";
import MentorCard from "@/components/mentors/MentorCard";
import MentorFilterSidebar from "@/components/mentors/MentorFilterSidebar";
import type { ExperienceLevel, Mentor } from "@/lib/mentors";

type MentorDirectoryProps = {
  mentors: Mentor[];
};

export default function MentorDirectory({ mentors }: MentorDirectoryProps) {
  const [query, setQuery] = useState("");
  const [selectedIndustries, setSelectedIndustries] = useState<string[]>([]);
  const [selectedExpertise, setSelectedExpertise] = useState<string[]>([]);
  const [selectedExperience, setSelectedExperience] = useState<ExperienceLevel | null>(null);

  const filteredMentors = useMemo(() => {
    const term = query.trim().toLowerCase();

    return mentors.filter((mentor) => {
      const matchesQuery =
        !term ||
        [mentor.name, mentor.role, mentor.bio, mentor.industry, ...mentor.skills]
          .some((value) => value.toLowerCase().includes(term));

      const matchesIndustry =
        selectedIndustries.length === 0 || selectedIndustries.includes(mentor.industry);

      const matchesExpertise =
        selectedExpertise.length === 0 ||
        selectedExpertise.some((skill) =>
          mentor.skills.some((mentorSkill) => mentorSkill.toLowerCase() === skill.toLowerCase())
        );

      const matchesExperience =
        selectedExperience === null || mentor.experienceLevel === selectedExperience;

      return matchesQuery && matchesIndustry && matchesExpertise && matchesExperience;
    });
  }, [mentors, query, selectedIndustries, selectedExpertise, selectedExperience]);

  const clearAll = useCallback(() => {
    setQuery("");
    setSelectedIndustries([]);
    setSelectedExpertise([]);
    setSelectedExperience(null);
  }, []);

  return (
    <div className="grid gap-8 lg:grid-cols-[18rem_1fr]">
      <MentorFilterSidebar
        selectedIndustries={selectedIndustries}
        selectedExpertise={selectedExpertise}
        selectedExperience={selectedExperience}
        onIndustryChange={setSelectedIndustries}
        onExpertiseChange={setSelectedExpertise}
        onExperienceChange={setSelectedExperience}
        onClearAll={clearAll}
      />

      <section aria-label="Mentor results" className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="w-full max-w-xl">
            <label htmlFor="mentor-search" className="mb-2 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Search mentors
            </label>
            <input
              id="mentor-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name, skill, role, or industry"
              className="w-full rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
            />
          </div>
          <p className="text-sm text-zinc-600 dark:text-zinc-400" aria-live="polite">
            {filteredMentors.length} {filteredMentors.length === 1 ? "mentor" : "mentors"} found
          </p>
        </div>

        {filteredMentors.length > 0 ? (
          <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredMentors.map((mentor) => (
              <li key={mentor.id}>
                <MentorCard mentor={mentor} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="rounded-2xl border border-dashed border-zinc-300 bg-white p-8 text-center dark:border-zinc-700 dark:bg-zinc-950">
            <p className="text-base font-medium text-zinc-900 dark:text-zinc-100">No mentors match your filters.</p>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">Try adjusting or clearing your filters to see more results.</p>
            <button
              type="button"
              onClick={clearAll}
              className="mt-4 inline-flex items-center justify-center rounded-full bg-teal-700 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-800 dark:bg-teal-500 dark:text-zinc-950 dark:hover:bg-teal-400"
            >
              Clear filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
