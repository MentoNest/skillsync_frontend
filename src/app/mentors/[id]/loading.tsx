export default function MentorProfileLoading() {
  return (
    <main
      aria-busy="true"
      className="min-h-screen bg-zinc-50 px-6 py-16 dark:bg-black sm:py-20"
    >
      <div
        role="status"
        className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-10 dark:border-zinc-800 dark:bg-zinc-950"
      >
        <span className="sr-only">Loading mentor profile</span>
        <div className="h-5 w-28 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
        <div className="mt-8 flex items-center gap-6">
          <div className="h-20 w-20 animate-pulse rounded-full bg-zinc-200 dark:bg-zinc-800" />
          <div className="flex flex-col gap-3">
            <div className="h-7 w-48 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
            <div className="h-5 w-36 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
          </div>
        </div>
        <div className="mt-10 h-24 animate-pulse rounded bg-zinc-100 dark:bg-zinc-900" />
      </div>
    </main>
  );
}
