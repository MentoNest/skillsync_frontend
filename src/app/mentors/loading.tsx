import { MentorCardSkeletonGrid } from "@/components/mentors/MentorCardSkeleton";

export default function MentorsLoading() {
  return (
    <main
      aria-busy="true"
      className="min-h-screen bg-zinc-50 px-6 py-16 dark:bg-black sm:py-20"
    >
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

        <div className="grid gap-8 lg:grid-cols-[18rem_1fr]">
          <div aria-hidden="true" className="lg:hidden">
            <div className="h-[38px] w-20 rounded-full border border-zinc-200 bg-white motion-safe:animate-pulse dark:border-zinc-800 dark:bg-zinc-950" />
          </div>

          <aside
            aria-hidden="true"
            className="hidden h-fit rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 lg:block"
          >
            <div className="h-6 w-20 rounded-md bg-zinc-200 motion-safe:animate-pulse dark:bg-zinc-800" />
            <div className="mt-6 space-y-6">
              {Array.from({ length: 3 }, (_, groupIndex) => (
                <div key={groupIndex} className="space-y-3">
                  <div className="h-5 w-28 rounded-md bg-zinc-200 motion-safe:animate-pulse dark:bg-zinc-800" />
                  <div className="space-y-2">
                    {Array.from({ length: 4 }, (__, itemIndex) => (
                      <div key={itemIndex} className="flex h-5 items-center gap-2">
                        <div className="h-4 w-4 rounded border border-zinc-200 bg-zinc-100 motion-safe:animate-pulse dark:border-zinc-800 dark:bg-zinc-900" />
                        <div className="h-3.5 w-28 rounded-md bg-zinc-100 motion-safe:animate-pulse dark:bg-zinc-900" />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </aside>

          <section aria-label="Mentor results" className="space-y-6">
            <div
              aria-hidden="true"
              className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
            >
              <div className="w-full max-w-xl">
                <div className="mb-2 h-5 w-28 rounded-md bg-zinc-200 motion-safe:animate-pulse dark:bg-zinc-800" />
                <div className="h-[38px] w-full rounded-lg border border-zinc-200 bg-white motion-safe:animate-pulse dark:border-zinc-800 dark:bg-zinc-950" />
              </div>
              <div className="h-5 w-28 rounded-md bg-zinc-100 motion-safe:animate-pulse dark:bg-zinc-900" />
            </div>

            <MentorCardSkeletonGrid
              count={6}
              columnsClassName="grid-cols-1 md:grid-cols-2 xl:grid-cols-3"
              label="Loading mentors"
              renderItemFooter={() => (
                <div className="flex h-5 items-center gap-2">
                  <div className="h-4 w-4 rounded border border-zinc-200 bg-zinc-100 motion-safe:animate-pulse dark:border-zinc-800 dark:bg-zinc-900" />
                  <div className="h-3.5 w-16 rounded-md bg-zinc-100 motion-safe:animate-pulse dark:bg-zinc-900" />
                </div>
              )}
            />
          </section>
        </div>
      </div>
    </main>
  );
}
