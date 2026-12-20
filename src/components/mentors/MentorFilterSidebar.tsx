"use client";

import { useEffect, useState } from "react";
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

function FilterContent(props: MentorFilterSidebarProps & { onApply?: () => void; showApply?: boolean }) {
  const { selectedIndustries, selectedExpertise, selectedExperience, onIndustryChange, onExpertiseChange, onExperienceChange, onClearAll, onApply, showApply } = props;
  const hasFilters = selectedIndustries.length > 0 || selectedExpertise.length > 0 || selectedExperience !== null;
  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-base font-semibold text-zinc-950 dark:text-zinc-50">Filters</h2>
        {hasFilters && (
          <button type="button" onClick={onClearAll} className="text-sm font-medium text-teal-700 underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 dark:text-teal-300">
            Clear filters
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
                  <input type="checkbox" checked={checked} onChange={() => onIndustryChange(toggleValue(selectedIndustries, industry))} className="h-4 w-4 rounded border-zinc-300 text-teal-700 focus:ring-2 focus:ring-teal-700" />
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
                  <input type="checkbox" checked={checked} onChange={() => onExpertiseChange(toggleValue(selectedExpertise, skill))} className="h-4 w-4 rounded border-zinc-300 text-teal-700 focus:ring-2 focus:ring-teal-700" />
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
                <input type="radio" name="experience-level-mobile" checked={selectedExperience === level} onChange={() => onExperienceChange(level)} className="h-4 w-4 border-zinc-300 text-teal-700 focus:ring-2 focus:ring-teal-700" />
                <span>{level}</span>
              </label>
            ))}
            <label className="flex cursor-pointer items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300">
              <input type="radio" name="experience-level-mobile" checked={selectedExperience === null} onChange={() => onExperienceChange(null)} className="h-4 w-4 border-zinc-300 text-teal-700 focus:ring-2 focus:ring-teal-700" />
              <span>Any</span>
            </label>
          </div>
        </fieldset>
      </div>

      {showApply && (
        <div className="mt-6 flex gap-3">
          <button type="button" onClick={onClearAll} className="inline-flex flex-1 items-center justify-center rounded-full border border-zinc-300 px-4 py-2 text-sm font-semibold text-zinc-800 hover:bg-zinc-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 dark:border-zinc-700 dark:text-zinc-100 dark:hover:bg-zinc-900">Clear</button>
          <button type="button" onClick={onApply} className="inline-flex flex-1 items-center justify-center rounded-full bg-teal-700 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 dark:bg-teal-500 dark:text-zinc-950">Apply filters</button>
        </div>
      )}
    </div>
  );
}

export default function MentorFilterSidebar(props: MentorFilterSidebarProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKeyDown);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKeyDown); document.body.style.overflow = prev; };
  }, [open]);

  return (
    <>
      <div className="lg:hidden">
        <button type="button" onClick={() => setOpen(true)} className="inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-white px-4 py-2 text-sm font-semibold text-zinc-800 hover:bg-zinc-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100" aria-haspopup="dialog" aria-expanded={open} aria-controls="mentor-filter-drawer">
          Filters
        </button>
      </div>

      <aside aria-label="Mentor filters" className="hidden h-fit rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 lg:block">
        <FilterContent {...props} />
      </aside>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Mentor filters" id="mentor-filter-drawer">
          <button type="button" className="absolute inset-0 bg-black/40" aria-label="Close filters" onClick={() => setOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-full max-w-sm overflow-y-auto bg-white p-5 shadow-xl dark:bg-zinc-950">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Refine mentors</span>
              <button type="button" onClick={() => setOpen(false)} className="rounded-md px-2 py-1 text-sm font-semibold text-zinc-700 hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 dark:text-zinc-200 dark:hover:bg-zinc-900" aria-label="Close filter drawer">Close</button>
            </div>
            <FilterContent {...props} showApply onApply={() => setOpen(false)} />
          </div>
        </div>
      )}
    </>
  );
}
