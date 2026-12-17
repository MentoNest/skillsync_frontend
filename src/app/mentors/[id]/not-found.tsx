import Link from "next/link";

export default function MentorProfileNotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 px-6 text-center dark:bg-black">
      <h1 className="text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
        Mentor not found
      </h1>
      <p className="mt-3 max-w-md text-zinc-600 dark:text-zinc-400">
        This mentor profile may have been removed or the link may be incorrect.
      </p>
      <Link
        href="/mentors"
        className="mt-6 inline-flex items-center justify-center rounded-full bg-teal-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 dark:bg-teal-500 dark:text-zinc-950 dark:hover:bg-teal-400"
      >
        Browse mentors
      </Link>
    </main>
  );
}
