"use client";

export type EventCardProps = {
  title: string;
  host: string;
  date: string;
  time: string;
  registrationCount: number;
  onRegister: () => void;
  registerLabel?: string;
  isRegistering?: boolean;
  className?: string;
};

export default function EventCard({
  title,
  host,
  date,
  time,
  registrationCount,
  onRegister,
  registerLabel = "Register",
  isRegistering = false,
  className = "",
}: EventCardProps) {
  return (
    <article
      className={`rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}
    >
      <h3 className="text-base font-semibold text-zinc-950 dark:text-zinc-50">
        {title}
      </h3>

      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        Hosted by <span className="font-medium text-zinc-800 dark:text-zinc-200">{host}</span>
      </p>

      <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
            Date
          </dt>
          <dd className="mt-1 text-zinc-800 dark:text-zinc-200">{date}</dd>
        </div>
        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
            Time
          </dt>
          <dd className="mt-1 text-zinc-800 dark:text-zinc-200">{time}</dd>
        </div>
      </dl>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-100 pt-4 dark:border-zinc-800">
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          {registrationCount} {registrationCount === 1 ? "registration" : "registrations"}
        </p>
        <button
          type="button"
          onClick={onRegister}
          disabled={isRegistering}
          className="inline-flex items-center justify-center rounded-lg bg-teal-700 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 dark:bg-teal-500 dark:text-zinc-950 dark:hover:bg-teal-400"
        >
          {isRegistering ? "Registering..." : registerLabel}
        </button>
      </div>
    </article>
  );
}
