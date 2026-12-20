import Link from "next/link";
import type { Mentor } from "@/lib/mentors";
import MentorAvailabilityBadge from "@/components/mentors/MentorAvailabilityBadge";
import MentorAvatar from "@/components/mentors/MentorAvatar";
import MentorRating from "@/components/mentors/MentorRating";
import MentorSkills from "@/components/mentors/MentorSkills";

export type MentorCardProps = {
  mentor: Mentor;
  ctaLabel?: string;
  ctaHref?: string;
  maxVisibleSkills?: number;
  className?: string;
};

export default function MentorCard({
  mentor,
  ctaLabel,
  ctaHref,
  maxVisibleSkills = 4,
  className = "",
}: MentorCardProps) {
  const firstName = mentor.name.trim().split(/\s+/)[0] ?? mentor.name;
  const resolvedCtaLabel = ctaLabel ?? `View ${firstName}'s profile`;
  const resolvedCtaHref = ctaHref ?? `/mentors/${mentor.id}`;

  return (
    <article
      className={`flex h-full flex-col rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md sm:p-6 dark:border-zinc-800 dark:bg-zinc-950 ${className}`}
    >
      <div className="flex items-start gap-4">
        <MentorAvatar
          src={mentor.imageUrl}
          alt={`${mentor.name} profile picture`}
          name={mentor.name}
          size="md"
        />
        <div className="min-w-0 flex-1">
          <h2 className="truncate text-lg font-semibold text-zinc-950 dark:text-zinc-50">
            {mentor.name}
          </h2>
          <p className="mt-0.5 text-sm text-zinc-600 dark:text-zinc-400">
            {mentor.role}
          </p>
          <div className="mt-2">
            <MentorRating
              rating={mentor.rating}
              reviewCount={mentor.reviewCount}
            />
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <MentorAvailabilityBadge availability={mentor.availability} />
        <p className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
          ${mentor.hourlyRate}
          <span className="font-normal text-zinc-500 dark:text-zinc-400">
            /hr
          </span>
        </p>
      </div>

      <p className="mt-4 flex-1 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
        {mentor.bio}
      </p>

      <div className="mt-5">
        <MentorSkills skills={mentor.skills} maxVisible={maxVisibleSkills} />
      </div>

      <Link
        href={resolvedCtaHref}
        className="mt-6 inline-flex w-fit items-center gap-2 text-sm font-semibold text-teal-700 transition-colors hover:text-teal-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700 dark:text-teal-300 dark:hover:text-teal-200"
      >
        {resolvedCtaLabel}
        <span aria-hidden="true">&rarr;</span>
      </Link>
    </article>
  );
}
