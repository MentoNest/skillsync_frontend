import Link from "next/link";

export default function LandingHero() {
  return (
    <section
      aria-labelledby="landing-hero-heading"
      className="w-full overflow-hidden bg-gradient-to-br from-teal-50 via-white to-emerald-50 px-6 py-16 dark:from-teal-950/40 dark:via-black dark:to-emerald-950/30 sm:py-24"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(18rem,0.8fr)]">
        <div>
          <p className="inline-flex rounded-full border border-teal-200 bg-white/80 px-3 py-1 text-sm font-semibold text-teal-800 dark:border-teal-900 dark:bg-zinc-950/70 dark:text-teal-200">
            Mentorship, resources, and community
          </p>
          <h1
            id="landing-hero-heading"
            className="mt-6 max-w-3xl text-4xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-5xl lg:text-6xl"
          >
            Grow your career with guidance that moves you forward.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-zinc-600 dark:text-zinc-300">
            Find a mentor, build practical skills, and take your next step with a
            community behind you.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/register"
              className="inline-flex items-center justify-center rounded-full bg-teal-700 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 motion-reduce:transition-none dark:bg-teal-500 dark:text-zinc-950 dark:hover:bg-teal-400"
            >
              Get started
            </Link>
            <Link
              href="/mentors"
              className="inline-flex items-center justify-center rounded-full border border-zinc-300 bg-white/80 px-6 py-3 text-sm font-semibold text-zinc-900 transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 motion-reduce:transition-none dark:border-zinc-700 dark:bg-zinc-950/70 dark:text-zinc-100 dark:hover:bg-zinc-900"
            >
              Browse mentors
            </Link>
          </div>
        </div>
        <div
          aria-hidden="true"
          className="grid grid-cols-2 gap-3 sm:gap-4"
        >
          <div className="col-span-2 rounded-3xl border border-teal-100 bg-white/90 p-6 shadow-sm dark:border-teal-900 dark:bg-zinc-950/80">
            <span className="text-sm font-semibold uppercase tracking-[0.16em] text-teal-700 dark:text-teal-300">
              Your next step
            </span>
            <p className="mt-3 text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
              Learn with people who have been there.
            </p>
          </div>
          <div className="rounded-3xl border border-zinc-200 bg-white/90 p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950/80">
            <span className="text-2xl" aria-hidden="true">01</span>
            <p className="mt-3 text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Find experienced mentors
            </p>
          </div>
          <div className="rounded-3xl border border-zinc-200 bg-white/90 p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950/80">
            <span className="text-2xl" aria-hidden="true">02</span>
            <p className="mt-3 text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Build skills with purpose
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
