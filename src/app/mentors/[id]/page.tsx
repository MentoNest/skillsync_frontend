import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import FeaturedMentorBadge from "@/components/mentors/FeaturedMentorBadge";
import MentorAvailabilityBadge from "@/components/mentors/MentorAvailabilityBadge";
import MentorAvatar from "@/components/mentors/MentorAvatar";
import MentorRating from "@/components/mentors/MentorRating";
import MentorSkills from "@/components/mentors/MentorSkills";
import { getMentorById } from "@/lib/mentors";
import { fetchMentorById } from "@/lib/mentors/api";

type MentorProfilePageProps = {
  params: Promise<{ id: string }>;
};

export default async function MentorProfilePage({
  params,
}: MentorProfilePageProps) {
  const { id } = await params;

  let mentor = null;
  try {
    mentor = await fetchMentorById(id);
  } catch {
    mentor = getMentorById(id) ?? null;
  }

  if (!mentor) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-zinc-50 px-6 py-16 dark:bg-black sm:py-20">
      <article className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-10 dark:border-zinc-800 dark:bg-zinc-950">
        <Link
          href="/mentors"
          className="text-sm font-semibold text-teal-700 hover:text-teal-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700 dark:text-teal-300 dark:hover:text-teal-200"
        >
          &larr; All mentors
        </Link>
        <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-center">
          {mentor.avatar ? (
            <Image
              src={mentor.avatar}
              alt={`${mentor.name} avatar`}
              width={80}
              height={80}
              className="h-20 w-20 shrink-0 rounded-full object-cover ring-1 ring-zinc-200 dark:ring-zinc-800"
            />
          ) : (
            <div
              aria-hidden="true"
              className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-teal-100 text-2xl font-semibold text-teal-800 dark:bg-teal-950 dark:text-teal-200"
            >
              {mentor.name
                .split(" ")
                .map((part) => part[0])
                .join("")}
            </div>
          )}
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                {mentor.name}
              </h1>
              <FeaturedMentorBadge featured={mentor.isFeatured} />
            </div>
            <p className="mt-2 text-lg text-zinc-600 dark:text-zinc-400">
              {mentor.headline}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <MentorAvailabilityBadge availability={mentor.availability} />
              <span className="inline-flex items-center rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
                {mentor.industry}
              </span>
              <span className="inline-flex items-center rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
                {mentor.experienceLevel}
              </span>
            </div>
          </div>
        </div>

        <dl className="mt-8 grid grid-cols-2 gap-4 rounded-xl border border-zinc-100 bg-zinc-50/60 p-4 sm:grid-cols-3 dark:border-zinc-800 dark:bg-zinc-900/40">
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
              Rating
            </dt>
            <dd className="mt-1 text-lg font-semibold text-zinc-950 dark:text-zinc-50">
              {mentor.rating.toFixed(1)} / 5.0
              {mentor.reviewCount !== undefined && (
                <span className="ml-1 text-xs font-normal text-zinc-500 dark:text-zinc-400">
                  ({mentor.reviewCount})
                </span>
              )}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
              Hourly Rate
            </dt>
            <dd className="mt-1 text-lg font-semibold text-zinc-950 dark:text-zinc-50">
              ${mentor.hourlyRate}/hr
            </dd>
          </div>
          {mentor.experienceYears !== undefined && (
            <div>
              <dt className="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                Experience
              </dt>
              <dd className="mt-1 text-lg font-semibold text-zinc-950 dark:text-zinc-50">
                {mentor.experienceYears} yrs
              </dd>
            </div>
          )}
        </dl>

        <section aria-labelledby="about-mentor-heading" className="mt-10">
          <h2
            id="about-mentor-heading"
            className="text-xl font-semibold text-zinc-950 dark:text-zinc-50"
          >
            About
          </h2>
          <p className="mt-3 leading-7 text-zinc-600 dark:text-zinc-400">
            {mentor.bio}
          </p>
        </section>
        <section aria-labelledby="mentor-skills-heading" className="mt-8">
          <h2
            id="mentor-skills-heading"
            className="mb-4 text-xl font-semibold text-zinc-950 dark:text-zinc-50"
          >
            Skills and expertise
          </h2>
          <MentorSkills skills={mentor.skills} maxVisible={8} />
        </section>
      </article>
    </main>
  );
}
