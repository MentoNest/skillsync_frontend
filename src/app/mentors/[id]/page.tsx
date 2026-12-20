import Link from "next/link";
import { notFound } from "next/navigation";
import MentorAvailabilityBadge from "@/components/mentors/MentorAvailabilityBadge";
import MentorAvatar from "@/components/mentors/MentorAvatar";
import MentorRating from "@/components/mentors/MentorRating";
import MentorSkills from "@/components/mentors/MentorSkills";
import { getMentorById } from "@/lib/mentors";

type MentorProfilePageProps = {
  params: Promise<{ id: string }>;
};

export default async function MentorProfilePage({
  params,
}: MentorProfilePageProps) {
  const { id } = await params;
  const mentor = getMentorById(id);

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
          <MentorAvatar
            src={mentor.imageUrl}
            alt={`${mentor.name} profile picture`}
            name={mentor.name}
            size="lg"
            priority
          />
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
              {mentor.name}
            </h1>
            <p className="mt-2 text-lg text-zinc-600 dark:text-zinc-400">
              {mentor.role}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-4">
              <MentorRating
                rating={mentor.rating}
                reviewCount={mentor.reviewCount}
                size="md"
              />
              <p className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                ${mentor.hourlyRate}
                <span className="font-normal text-zinc-500 dark:text-zinc-400">
                  /hr
                </span>
              </p>
            </div>
            <div className="mt-4">
              <MentorAvailabilityBadge
                availability={mentor.availability}
              />
            </div>
          </div>
        </div>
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
