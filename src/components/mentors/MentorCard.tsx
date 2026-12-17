import Link from "next/link";
import type { Mentor } from "@/lib/mentors";
import MentorAvailabilityBadge from "@/components/mentors/MentorAvailabilityBadge";
import MentorSkills from "@/components/mentors/MentorSkills";

type MentorCardProps = {
  mentor: Mentor;
};

export default function MentorCard({ mentor }: MentorCardProps) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-950">
      <div className="flex items-start gap-4">
        <div
          aria-hidden="true"
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-teal-100 text-lg font-semibold text-teal-800 dark:bg-teal-950 dark:text-teal-200"
        >
          {mentor.name
            .split(" ")
            .map((part) => part[0])
            .join("")}
        </div>
        <div>
          <h2 className="text-lg font-semibold text-zinc-950 dark:text-zinc-50">
            {mentor.name}
          </h2>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            {mentor.role}
          </p>
        </div>
      </div>
      <div className="mt-4">
        <MentorAvailabilityBadge availability={mentor.availability} />
      </div>
      <p className="mt-4 flex-1 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
        {mentor.bio}
      </p>
      <div className="mt-5">
        <MentorSkills skills={mentor.skills} />
      </div>
      <Link
        href={`/mentors/${mentor.id}`}
        className="mt-6 inline-flex w-fit items-center gap-2 text-sm font-semibold text-teal-700 transition-colors hover:text-teal-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700 dark:text-teal-300 dark:hover:text-teal-200"
      >
        View {mentor.name.split(" ")[0]}&apos;s profile
        <span aria-hidden="true">&rarr;</span>
      </Link>
    </article>
  );
}
