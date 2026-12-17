import MentorCard from "@/components/mentors/MentorCard";
import { mentors } from "@/lib/mentors";

export default function MentorsPage() {
  return (
    <main className="min-h-screen bg-zinc-50 px-6 py-16 dark:bg-black sm:py-20">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10">
        <header className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-700 dark:text-teal-300">
            Mentorship
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl dark:text-zinc-50">
            Meet your next mentor
          </h1>
          <p className="mt-4 text-base leading-7 text-zinc-600 dark:text-zinc-400">
            Explore experienced mentors and find the right guide for your next
            step.
          </p>
        </header>
        <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {mentors.map((mentor) => (
            <li key={mentor.id}>
              <MentorCard mentor={mentor} />
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
