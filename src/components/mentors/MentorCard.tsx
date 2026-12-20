import { memo } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Mentor } from "@/types/mentor";
import FeaturedMentorBadge from "@/components/mentors/FeaturedMentorBadge";
import MentorAvailabilityBadge from "@/components/mentors/MentorAvailabilityBadge";
import MentorSkills from "@/components/mentors/MentorSkills";
import BookmarkButton from "@/components/mentors/BookmarkButton";

export type MentorCardProps = {
  mentor: Mentor;
  ctaLabel?: string;
  ctaHref?: string;
  maxVisibleSkills?: number;
  className?: string;
  showBookmark?: boolean;
};

function getInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export default memo(MentorCard);

function MentorCard({
  mentor,
  ctaLabel,
  ctaHref,
  maxVisibleSkills,
  className = "",
  showBookmark = true,
}: MentorCardProps) {
  const firstName = mentor.name.split(" ")[0] ?? mentor.name;
  const resolvedCtaHref = ctaHref ?? `/mentors/${mentor.id}`;
  const resolvedCtaLabel = ctaLabel ?? `View ${firstName}'s profile`;

  return (
    <article
      className={`flex h-full flex-col rounded-2xl border bg-white p-6 shadow-sm transition-shadow hover:shadow-md focus-within:ring-2 focus-within:ring-teal-600/30 dark:bg-zinc-950 ${
        mentor.isFeatured
          ? "border-amber-200 ring-1 ring-amber-200/60 dark:border-amber-500/30 dark:ring-amber-500/20"
          : "border-zinc-200 dark:border-zinc-800"
      } ${className}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-4">
          {mentor.avatar ? (
            <Image
              src={mentor.avatar}
              alt={`${mentor.name} avatar`}
              width={56}
              height={56}
              className="h-14 w-14 shrink-0 rounded-full object-cover ring-1 ring-zinc-200 dark:ring-zinc-800"
            />
          ) : (
            <div
              aria-hidden="true"
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-teal-100 text-lg font-semibold text-teal-800 dark:bg-teal-950 dark:text-teal-200"
            >
              {getInitials(mentor.name)}
            </div>
          )}
          <div className="min-w-0">
            <h2 className="truncate text-lg font-semibold text-zinc-950 dark:text-zinc-50">
              {mentor.name}
            </h2>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              {mentor.headline}
            </p>
          </div>
        </div>
        <FeaturedMentorBadge featured={mentor.isFeatured} className="shrink-0" />
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2" aria-label="Mentor details">
        <MentorAvailabilityBadge availability={mentor.availability} />
        <span className="inline-flex items-center rounded-full bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
          {mentor.industry}
        </span>
        <span className="inline-flex items-center rounded-full bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
          {mentor.experienceLevel}
        </span>
      </div>

      <div className="mt-4 flex items-center justify-between gap-4 border-y border-zinc-100 py-3 text-sm dark:border-zinc-800/80">
        <div
          className="flex items-center gap-1.5 text-zinc-700 dark:text-zinc-300"
          aria-label={`Rated ${mentor.rating.toFixed(1)} out of 5${
            mentor.reviewCount !== undefined ? ` from ${mentor.reviewCount} reviews` : ""
          }`}
        >
          <svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4 text-amber-500">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.958a1 1 0 0 0 .95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.368 2.447a1 1 0 0 0-.364 1.118l1.287 3.958c.3.921-.755 1.688-1.54 1.118l-3.367-2.447a1 1 0 0 0-1.175 0l-3.368 2.447c-.784.57-1.838-.197-1.539-1.118l1.287-3.958a1 1 0 0 0-.364-1.118L2.063 9.385c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 0 0 .95-.69l1.286-3.958Z" />
          </svg>
          <span className="font-semibold text-zinc-950 dark:text-zinc-50">{mentor.rating.toFixed(1)}</span>
          {mentor.reviewCount !== undefined && (
            <span className="text-xs text-zinc-500 dark:text-zinc-400">({mentor.reviewCount})</span>
          )}
        </div>
        <p className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
          ${mentor.hourlyRate}
          <span className="font-normal text-zinc-500 dark:text-zinc-400">/hr</span>
        </p>
      </div>

      <p className="mt-4 flex-1 text-sm leading-6 text-zinc-600 dark:text-zinc-400">{mentor.bio}</p>

      <div className="mt-5">
        <MentorSkills skills={mentor.skills} maxVisible={maxVisibleSkills} />
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <Link
          href={resolvedCtaHref}
          aria-label={resolvedCtaLabel}
          className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-teal-700 transition-colors hover:text-teal-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700 dark:text-teal-300 dark:hover:text-teal-200"
        >
          {resolvedCtaLabel}
          <span aria-hidden="true">&rarr;</span>
        </Link>
        {showBookmark && <BookmarkButton mentorId={mentor.id} mentorName={mentor.name} />}
      </div>
    </article>
  );
}
