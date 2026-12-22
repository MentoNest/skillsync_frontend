export type CommunityStat = {
  label: string;
  value: number | string;
};

export type CommunityStatisticsWidgetProps = {
  totalMembers?: number;
  activeDiscussions?: number;
  totalDiscussions?: number;
  eventsThisMonth?: number;
};

function formatStatValue(value: number | string): string {
  return typeof value === "number" ? value.toLocaleString("en-US") : value;
}

export default function CommunityStatisticsWidget({
  totalMembers = 1248,
  activeDiscussions = 42,
  totalDiscussions = 326,
  eventsThisMonth = 6,
}: CommunityStatisticsWidgetProps) {
  const metrics: CommunityStat[] = [
    { label: "Total Members", value: totalMembers },
    { label: "Active Discussions", value: activeDiscussions },
    { label: "Total Discussions", value: totalDiscussions },
    { label: "Events This Month", value: eventsThisMonth },
  ];

  return (
    <section
      aria-labelledby="community-statistics-heading"
      className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950"
    >
      <h2
        id="community-statistics-heading"
        className="text-base font-semibold text-zinc-950 dark:text-zinc-50"
      >
        Community Statistics
      </h2>

      <dl className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
        {metrics.map((metric) => (
          <div
            key={metric.label}
            className="flex items-center justify-between gap-3 rounded-xl bg-zinc-50 px-3.5 py-2.5 dark:bg-zinc-900/70"
          >
            <dt className="text-sm text-zinc-600 dark:text-zinc-400">
              {metric.label}
            </dt>
            <dd className="text-sm font-semibold tabular-nums text-zinc-950 dark:text-zinc-50">
              {formatStatValue(metric.value)}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
