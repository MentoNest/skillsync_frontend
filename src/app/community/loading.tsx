function SkeletonBar({ className = "" }: { className?: string }) {
  return (
    <div
      className={`rounded-md bg-zinc-200 motion-safe:animate-pulse dark:bg-zinc-800 ${className}`}
    />
  );
}

function CommunityDiscussionSkeleton() {
  return (
    <article className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
      <div className="flex items-start gap-3">
        <SkeletonBar className="h-10 w-10 shrink-0 rounded-full" />
        <div className="min-w-0 flex-1 space-y-2">
          <SkeletonBar className="h-4 w-28" />
          <SkeletonBar className="h-5 w-3/4" />
        </div>
      </div>
      <div className="mt-4 space-y-2">
        <SkeletonBar className="h-4 w-full" />
        <SkeletonBar className="h-4 w-4/5" />
      </div>
      <div className="mt-4 flex flex-wrap gap-3">
        <SkeletonBar className="h-4 w-24" />
        <SkeletonBar className="h-4 w-20" />
        <SkeletonBar className="h-4 w-16" />
      </div>
      <div className="mt-4 flex gap-5 border-t border-zinc-100 pt-4 dark:border-zinc-900">
        <SkeletonBar className="h-5 w-14" />
        <SkeletonBar className="h-5 w-16" />
      </div>
    </article>
  );
}

export default function CommunityLoading() {
  return (
    <main
      aria-busy="true"
      className="min-h-screen bg-zinc-50 px-6 py-16 dark:bg-black sm:py-20"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8">
        <section
          aria-hidden="true"
          className="overflow-hidden rounded-3xl bg-gradient-to-r from-teal-800 via-teal-700 to-emerald-800 px-6 py-10 shadow-sm sm:px-10 sm:py-12"
        >
          <div className="max-w-2xl">
            <SkeletonBar className="h-4 w-24 bg-teal-600/70 dark:bg-teal-600/70" />
            <SkeletonBar className="mt-3 h-[72px] w-full max-w-lg bg-teal-600/70 dark:bg-teal-600/70 sm:h-10" />
            <SkeletonBar className="mt-4 h-4 w-full max-w-xl bg-teal-600/70 dark:bg-teal-600/70" />
            <SkeletonBar className="mt-2 h-4 w-4/5 max-w-md bg-teal-600/70 dark:bg-teal-600/70 sm:hidden" />
            <SkeletonBar className="mt-7 h-10 w-36 rounded-full bg-white/80 dark:bg-white/80" />
          </div>
        </section>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <section aria-label="Loading community discussions" className="space-y-6">
            <div aria-hidden="true" className="flex items-end justify-between gap-4">
              <div className="flex gap-2 border-b border-zinc-200 dark:border-zinc-800">
                <SkeletonBar className="h-10 w-24" />
                <SkeletonBar className="h-10 w-20" />
                <SkeletonBar className="h-10 w-24" />
              </div>
              <SkeletonBar className="mb-2 h-5 w-28" />
            </div>
            <div aria-hidden="true" className="space-y-4">
              {Array.from({ length: 5 }, (_, index) => (
                <CommunityDiscussionSkeleton key={index} />
              ))}
            </div>
          </section>

          <aside aria-hidden="true" className="space-y-6">
            <section className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
              <SkeletonBar className="h-5 w-28" />
              <div className="mt-4 space-y-2">
                {Array.from({ length: 4 }, (_, index) => (
                  <SkeletonBar key={index} className="h-7 w-28 rounded-full" />
                ))}
              </div>
            </section>

            <section className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
              <SkeletonBar className="h-5 w-32" />
              {Array.from({ length: 2 }, (_, index) => (
                <div
                  key={index}
                  className="border-b border-zinc-100 py-4 last:border-b-0 last:pb-0 dark:border-zinc-900"
                >
                  <SkeletonBar className="h-4 w-full" />
                  <SkeletonBar className="mt-2 h-4 w-3/4" />
                  <SkeletonBar className="mt-2 h-4 w-4/5" />
                  <div className="mt-3 flex items-center justify-between gap-2">
                    <SkeletonBar className="h-3 w-24" />
                    <SkeletonBar className="h-7 w-20 rounded-full" />
                  </div>
                </div>
              ))}
            </section>

            <section className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
              <SkeletonBar className="h-5 w-40" />
              <div className="mt-4 space-y-3">
                {Array.from({ length: 2 }, (_, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between gap-3 rounded-xl bg-zinc-50 px-3.5 py-3 dark:bg-zinc-900/70"
                  >
                    <SkeletonBar className="h-4 w-24" />
                    <SkeletonBar className="h-4 w-10" />
                  </div>
                ))}
              </div>
            </section>
          </aside>
        </div>
      </div>
    </main>
  );
}
