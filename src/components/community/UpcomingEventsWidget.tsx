"use client";

import Link from "next/link";
import { useMemo, useId } from "react";

export type UpcomingEvent = {
  id: string;
  title: string;
  host: string;
  /** ISO 8601 date-time string, e.g. "2027-01-16T16:00:00Z". */
  startsAt: string;
  registrationCount: number;
  /** When set, the CTA links here ("View event") instead of calling onRegister. */
  href?: string;
};

export type UpcomingEventsWidgetProps = {
  events: UpcomingEvent[];
  /** Maximum number of events to show. Defaults to 3. */
  limit?: number;
  /** Reference time for filtering out past events. Injectable for testing/reuse. */
  now?: Date;
  /** Called when the "Register" button is clicked (events without an href). */
  onRegister?: (event: UpcomingEvent) => void;
  /** Ids the current user has registered for; their CTA shows disabled "Registered". */
  registeredIds?: string[];
  className?: string;
};

/**
 * Events that have not started yet, soonest first, capped at `limit`.
 * Events with an unparseable `startsAt` are dropped.
 */
export function getUpcomingEvents(
  events: UpcomingEvent[],
  now: Date,
  limit: number,
): UpcomingEvent[] {
  return events
    .map((event) => ({ event, startsAtMs: Date.parse(event.startsAt) }))
    .filter(({ startsAtMs }) => !Number.isNaN(startsAtMs) && startsAtMs >= now.getTime())
    .sort((a, b) => a.startsAtMs - b.startsAtMs)
    .slice(0, Math.max(0, limit))
    .map(({ event }) => event);
}

// Explicit locale + UTC so server and client render identical text
// (no hydration mismatch from differing local timezones).
const dateFormatter = new Intl.DateTimeFormat("en-US", {
  weekday: "short",
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});
const timeFormatter = new Intl.DateTimeFormat("en-US", {
  hour: "numeric",
  minute: "2-digit",
  timeZone: "UTC",
});

const ctaClassName =
  "inline-flex shrink-0 items-center justify-center rounded-full bg-teal-700 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-teal-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 dark:bg-teal-600 dark:hover:bg-teal-500 dark:focus-visible:outline-teal-300";

/**
 * Sidebar card listing the next upcoming community events.
 *
 * CTA behaviour: a registered event shows a disabled "Registered" button;
 * otherwise an event with `href` links to it ("View event"), an event
 * without one shows a "Register" button when `onRegister` is provided,
 * and the CTA is omitted entirely when neither is available.
 */
export default function UpcomingEventsWidget({
  events,
  limit = 3,
  now,
  onRegister,
  registeredIds,
  className = "",
}: UpcomingEventsWidgetProps) {
  const headingId = useId();
  const nowMs = now?.getTime();
  const upcoming = useMemo(
    () => getUpcomingEvents(events, nowMs === undefined ? new Date() : new Date(nowMs), limit),
    [events, nowMs, limit],
  );
  const registered = useMemo(() => new Set(registeredIds ?? []), [registeredIds]);

  return (
    <section
      aria-labelledby={headingId}
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950 ${className}`}
    >
      <h2 id={headingId} className="text-base font-semibold text-zinc-950 dark:text-zinc-50">
        Upcoming Events
      </h2>

      {upcoming.length === 0 ? (
        <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">
          No upcoming events. Check back soon.
        </p>
      ) : (
        <ul className="mt-2 divide-y divide-zinc-100 dark:divide-zinc-900">
          {upcoming.map((event) => {
            const startsAt = new Date(event.startsAt);
            const isRegistered = registered.has(event.id);
            return (
              <li key={event.id} className="py-4 first:pt-3 last:pb-0">
                <h3 className="text-sm font-semibold break-words text-zinc-950 dark:text-zinc-50">
                  {event.title}
                </h3>
                <p className="mt-1 text-sm break-words text-zinc-600 dark:text-zinc-400">
                  Hosted by {event.host}
                </p>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                  <time dateTime={event.startsAt}>
                    {dateFormatter.format(startsAt)} · {timeFormatter.format(startsAt)} UTC
                  </time>
                </p>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    {event.registrationCount.toLocaleString("en-US")} registered
                  </span>
                  {isRegistered ? (
                    <button
                      type="button"
                      disabled
                      aria-label={`Registered for ${event.title}`}
                      className="inline-flex shrink-0 cursor-not-allowed items-center justify-center rounded-full bg-zinc-100 px-3 py-1.5 text-xs font-semibold text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400"
                    >
                      Registered
                    </button>
                  ) : event.href ? (
                    <Link
                      href={event.href}
                      aria-label={`View event: ${event.title}`}
                      className={ctaClassName}
                    >
                      View event
                    </Link>
                  ) : onRegister ? (
                    <button
                      type="button"
                      onClick={() => onRegister(event)}
                      aria-label={`Register for ${event.title}`}
                      className={ctaClassName}
                    >
                      Register
                    </button>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
