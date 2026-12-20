"use client";

import type { ExperienceLevel } from "@/lib/mentors";
import { experienceLevels, mentorExpertiseOptions, mentorIndustries } from "@/lib/mentors";

type MentorFilterSidebarProps = {
  selectedIndustries: string[];
  selectedExpertise: string[];
  selectedExperience: ExperienceLevel | null;
  onIndustryChange: (industries: string[]) => void;
  onExpertiseChange: (expertise: string[]) => void;
  onExperienceChange: (level: ExperienceLevel | null) => void;
  onClearAll: () => void;
};

function toggleValue<T extends string>(current: T[], value: T) {
  return current.includes(value) ? current.filter((v) => v !== value) : [...current, value];
}

export default function MentorFilterSidebar({
  selectedIndustries,
  selectedExpertise,
  selectedExperience,
  onIndustryChange,
  onExpertiseChange,
  onExperienceChange,
  onClearAll,
}: MentorFilterSidebarProps) {
  const hasFilters =
    selectedIndustries.length > 0 || selectedExpertise.length > 0 || selectedExperience !== null;

  return (
    <aside
      aria-label="Mentor filters"
      className="h-fit rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950"
    >
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-base font-semibold text-zinc-950 dark:text-zinc-50">Filters</h2>
        {hasFilters && (
          <button
            type="button"
            onClick={onClearAll}
            className="text-sm font-medium text-teal-700 underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 dark:text-teal-300" aria-label="Clear all mentor filters"
          >
            Clear all
          </button>
        )}
      </div>

      <div className="mt-6 space-y-6">
        <fieldset className="space-y-3">
          <legend className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Industry</legend>
          <div className="space-y-2">
            {mentorIndustries.map((industry) => {
              const checked = selectedIndustries.includes(industry);
              return (
                <label key={industry} className="flex cursor-pointer items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => onIndustryChange(toggleValue(selectedIndustries, industry))}
                    className="h-4 w-4 rounded border-zinc-300 text-teal-700 focus:ring-teal-700 focus:ring-2"
                  />
                  <span>{industry}</span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <fieldset className="space-y-3">
          <legend className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Expertise</legend>
          <div className="space-y-2">
            {mentorExpertiseOptions.map((skill) => {
              const checked = selectedExpertise.includes(skill);
              return (
                <label key={skill} className="flex cursor-pointer items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => onExpertiseChange(toggleValue(selectedExpertise, skill))}
                    className="h-4 w-4 rounded border-zinc-300 text-teal-700 focus:ring-teal-700 focus:ring-2"
                  />
                  <span>{skill}</span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <fieldset className="space-y-3">
          <legend className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Experience level</legend>
          <div className="space-y-2">
            {experienceLevels.map((level) => (
              <label key={level} className="flex cursor-pointer items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300">
                <input
                  type="radio"
                  name="experience-level"
                  checked={selectedExperience === level}
                  onChange={() => onExperienceChange(level)}
                  className="h-4 w-4 border-zinc-300 text-teal-700 focus:ring-teal-700 focus:ring-2"
                />
                <span>{level}</span>
              </label>
            ))}
            <label className="flex cursor-pointer items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300">
              <input
                type="radio"
                name="experience-level"
                checked={selectedExperience === null}
                onChange={() => onExperienceChange(null)}
                className="h-4 w-4 border-zinc-300 text-teal-700 focus:ring-teal-700 focus:ring-2"
              />
              <span>Any</span>
            </label>
          </div>
        </fieldset>
      </div>
    </aside>
  );
}
