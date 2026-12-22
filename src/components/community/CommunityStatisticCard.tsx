import type { ReactNode } from "react";

export type CommunityStatisticCardProps = {
  /** What the number measures, e.g. "Total Members". */
  label: string;
  /** The statistic, already formatted — e.g. "2,400+" or "98%". */
  value: string;
  /** Optional decorative icon rendered above the value. Hidden from assistive technology; the label names the statistic. */
  icon?: ReactNode;
  /** Optional extra classes for layout flexibility. */
  className?: string;
};

export default function CommunityStatisticCard({
  label,
  value,
  icon,
  className = "",
}: CommunityStatisticCardProps) {
  return (
    <div
      className={`flex flex-col items-center gap-2 rounded-2xl border border-zinc-200 bg-white p-5 text-center shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}
    >
      {icon ? (
        <span
          aria-hidden="true"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-50 text-teal-700 dark:bg-teal-950/40 dark:text-teal-300"
        >
          {icon}
        </span>
      ) : null}
      <p className="text-3xl font-semibold tabular-nums tracking-tight text-zinc-950 dark:text-zinc-50">
        {value}
      </p>
      <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">{label}</p>
    </div>
  );
}
