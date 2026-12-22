const categories = ["Mentorship", "Engineering", "Design", "Career"];

export default function CommunitySidebar() {
  return (
    <aside className="space-y-6" aria-label="Community sidebar">
      <section className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
        <h2 className="text-base font-semibold text-zinc-950 dark:text-zinc-50">Categories</h2>
        <ul className="mt-3 space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
          {categories.map((category) => (
            <li key={category}>
              <span className="inline-block rounded-full bg-zinc-100 px-3 py-1 dark:bg-zinc-900">
                {category}
              </span>
            </li>
          ))}
        </ul>
      </section>
      <section className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
        <h2 className="text-base font-semibold text-zinc-950 dark:text-zinc-50">Upcoming Events</h2>
        <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">
          No upcoming events. Check back soon.
        </p>
      </section>
      <section className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
        <h2 className="text-base font-semibold text-zinc-950 dark:text-zinc-50">Community Statistics</h2>
        <dl className="mt-3 space-y-2 text-sm">
          <div className="flex justify-between">
            <dt className="text-zinc-600 dark:text-zinc-400">Members</dt>
            <dd className="font-medium text-zinc-900 dark:text-zinc-100">1,248</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-zinc-600 dark:text-zinc-400">Discussions</dt>
            <dd className="font-medium text-zinc-900 dark:text-zinc-100">326</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-zinc-600 dark:text-zinc-400">Replies</dt>
            <dd className="font-medium text-zinc-900 dark:text-zinc-100">2,140</dd>
          </div>
        </dl>
      </section>
    </aside>
  );
}
