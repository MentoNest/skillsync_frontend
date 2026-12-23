"use client";

import Link from "next/link";
import { useEffect, useId, useMemo, useRef, useState, type FormEvent } from "react";
import { LockedBadge, PinnedBadge } from "@/components/community/ModerationBadges";
import {
  REPORT_REASON_LABELS,
  REPORT_RESOLUTION_LABELS,
  REPORT_STATUS_LABELS,
  useModeration,
  type CommunityReport,
  type ReportResolution,
  type ReportStatus,
} from "@/lib/community/moderation";
import { SAMPLE_DISCUSSIONS } from "@/lib/community/sampleData";

type QueueFilter = "open" | ReportStatus | "all";

const FILTERS: { id: QueueFilter; label: string }[] = [
  { id: "open", label: "Open" },
  { id: "pending", label: "Pending" },
  { id: "in-review", label: "In review" },
  { id: "resolved", label: "Resolved" },
  { id: "dismissed", label: "Dismissed" },
  { id: "all", label: "All" },
];

const REVIEWER = "Moderator";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 dark:focus-visible:outline-teal-300";
const primaryButton = `inline-flex items-center justify-center rounded-lg bg-teal-700 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-50 ${focusRing}`;
const secondaryButton = `inline-flex items-center justify-center rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-800 hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900 ${focusRing}`;
const card = "rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950";

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  hour: "numeric",
  minute: "2-digit",
  timeZone: "UTC",
});

function formatDate(iso?: string) {
  if (!iso) return "—";
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? iso : `${dateFormatter.format(d)} UTC`;
}

const statusStyles: Record<ReportStatus, string> = {
  pending: "bg-amber-50 text-amber-900 ring-amber-300 dark:bg-amber-950/50 dark:text-amber-200 dark:ring-amber-800",
  "in-review": "bg-sky-50 text-sky-900 ring-sky-300 dark:bg-sky-950/50 dark:text-sky-200 dark:ring-sky-800",
  resolved: "bg-emerald-50 text-emerald-900 ring-emerald-300 dark:bg-emerald-950/50 dark:text-emerald-200 dark:ring-emerald-800",
  dismissed: "bg-zinc-100 text-zinc-800 ring-zinc-300 dark:bg-zinc-900 dark:text-zinc-200 dark:ring-zinc-700",
};

function StatusBadge({ status }: { status: ReportStatus }) {
  return (
    <span className={`inline-flex shrink-0 items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${statusStyles[status]}`}>
      {REPORT_STATUS_LABELS[status]}
    </span>
  );
}

function matchesFilter(report: CommunityReport, filter: QueueFilter) {
  if (filter === "all") return true;
  if (filter === "open") return report.status === "pending" || report.status === "in-review";
  return report.status === filter;
}

export default function CommunityModerationPanel() {
  const { state, setPinned, setLocked, updateReport } = useModeration();
  const [filter, setFilter] = useState<QueueFilter>("open");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState("");

  const counts = useMemo(() => {
    const result: Record<QueueFilter, number> = { open: 0, pending: 0, "in-review": 0, resolved: 0, dismissed: 0, all: 0 };
    for (const r of state.reports) {
      result.all += 1;
      result[r.status] += 1;
      if (r.status === "pending" || r.status === "in-review") result.open += 1;
    }
    return result;
  }, [state.reports]);

  const queue = useMemo(
    () =>
      state.reports
        .filter((r) => matchesFilter(r, filter))
        .sort((a, b) => Date.parse(b.reportedAt) - Date.parse(a.reportedAt)),
    [state.reports, filter],
  );

  const selected = state.reports.find((r) => r.id === selectedId) ?? null;

  function announce(message: string) {
    setAnnouncement(message);
  }

  return (
    <div className="flex flex-col gap-8">
      <p role="status" className="sr-only">
        {announcement}
      </p>

      <section aria-labelledby="moderation-summary-heading">
        <h2 id="moderation-summary-heading" className="sr-only">
          Moderation status
        </h2>
        <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {(["pending", "in-review", "resolved", "dismissed"] as const).map((status) => (
            <div key={status} className={card}>
              <dt className="text-sm font-medium text-zinc-700 dark:text-zinc-300">{REPORT_STATUS_LABELS[status]}</dt>
              <dd className="mt-1 text-2xl font-semibold tabular-nums text-zinc-950 dark:text-zinc-50">{counts[status]}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]">
        <section aria-labelledby="report-queue-heading" className="space-y-4">
          <h2 id="report-queue-heading" className="text-lg font-semibold text-zinc-950 dark:text-zinc-50">
            Report queue
          </h2>
          <div role="group" aria-label="Filter reports by status" className="flex flex-wrap gap-2">
            {FILTERS.map((f) => {
              const active = f.id === filter;
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(f.id)}
                  className={`rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${focusRing} ${
                    active
                      ? "bg-teal-700 text-white dark:bg-teal-500 dark:text-zinc-950"
                      : "bg-zinc-100 text-zinc-800 hover:bg-zinc-200 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                  }`}
                >
                  {f.label} <span className="tabular-nums">({counts[f.id]})</span>
                </button>
              );
            })}
          </div>

          {queue.length === 0 ? (
            <p className="rounded-2xl border border-dashed border-zinc-300 bg-white p-6 text-center text-sm text-zinc-700 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300">
              No reports in this view.
            </p>
          ) : (
            <ul className="space-y-3">
              {queue.map((report) => {
                const active = report.id === selectedId;
                return (
                  <li key={report.id}>
                    <button
                      type="button"
                      aria-current={active ? "true" : undefined}
                      onClick={() => setSelectedId(report.id)}
                      className={`w-full rounded-2xl border p-4 text-left transition-colors ${focusRing} ${
                        active
                          ? "border-teal-700 bg-teal-50 dark:border-teal-400 dark:bg-teal-950/40"
                          : "border-zinc-200 bg-white hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:bg-zinc-900"
                      }`}
                    >
                      <span className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                          {REPORT_REASON_LABELS[report.reason]}
                        </span>
                        <StatusBadge status={report.status} />
                      </span>
                      <span className="mt-1 block truncate text-sm text-zinc-700 dark:text-zinc-300">
                        {report.discussionTitle}
                      </span>
                      <span className="mt-1 block text-xs text-zinc-600 dark:text-zinc-400">
                        Reported {formatDate(report.reportedAt)}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        <ReportDetails
          report={selected}
          locked={selected ? state.lockedIds.includes(selected.discussionId) : false}
          onStartReview={(r) => {
            updateReport(r.id, { status: "in-review", reviewer: REVIEWER });
            announce("Report marked as in review.");
          }}
          onResolve={(r, resolution, note) => {
            updateReport(r.id, { status: "resolved", resolution, resolutionNote: note, reviewer: REVIEWER });
            if (resolution === "discussion-locked") setLocked(r.discussionId, true);
            announce(`Report resolved: ${REPORT_RESOLUTION_LABELS[resolution]}.`);
          }}
          onDismiss={(r, note) => {
            updateReport(r.id, { status: "dismissed", resolutionNote: note, reviewer: REVIEWER });
            announce("Report dismissed.");
          }}
          onReopen={(r) => {
            updateReport(r.id, { status: "pending", resolution: undefined, resolutionNote: undefined });
            announce("Report reopened.");
          }}
        />
      </div>

      <section aria-labelledby="discussion-controls-heading" className="space-y-4">
        <h2 id="discussion-controls-heading" className="text-lg font-semibold text-zinc-950 dark:text-zinc-50">
          Discussion controls
        </h2>
        <p className="text-sm text-zinc-700 dark:text-zinc-300">
          Pinned discussions appear at the top of the community feed. Locked discussions stay visible but accept no new replies.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
          <table className="w-full min-w-[36rem] text-left text-sm">
            <caption className="sr-only">Pin and lock discussions</caption>
            <thead className="border-b border-zinc-200 text-zinc-700 dark:border-zinc-800 dark:text-zinc-300">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold">Discussion</th>
                <th scope="col" className="px-4 py-3 font-semibold">Status</th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-900">
              {SAMPLE_DISCUSSIONS.map((d) => {
                const pinned = state.pinnedIds.includes(d.id);
                const locked = state.lockedIds.includes(d.id);
                return (
                  <tr key={d.id}>
                    <th scope="row" className="px-4 py-3 font-medium text-zinc-950 dark:text-zinc-50">
                      <Link href={`/community/discussions/${encodeURIComponent(d.id)}`} className={`rounded hover:underline ${focusRing}`}>
                        {d.title}
                      </Link>
                    </th>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-2">
                        {pinned && <PinnedBadge />}
                        {locked && <LockedBadge />}
                        {!pinned && !locked && <span className="text-zinc-700 dark:text-zinc-300">Open</span>}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          aria-pressed={pinned}
                          aria-label={`${pinned ? "Unpin" : "Pin"} ${d.title}`}
                          onClick={() => {
                            setPinned(d.id, !pinned);
                            announce(`${d.title} ${pinned ? "unpinned" : "pinned"}.`);
                          }}
                          className={secondaryButton}
                        >
                          {pinned ? "Unpin" : "Pin"}
                        </button>
                        <button
                          type="button"
                          aria-pressed={locked}
                          aria-label={`${locked ? "Unlock" : "Lock"} ${d.title}`}
                          onClick={() => {
                            setLocked(d.id, !locked);
                            announce(`${d.title} ${locked ? "unlocked" : "locked"}.`);
                          }}
                          className={secondaryButton}
                        >
                          {locked ? "Unlock" : "Lock"}
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

type ReportDetailsProps = {
  report: CommunityReport | null;
  locked: boolean;
  onStartReview: (report: CommunityReport) => void;
  onResolve: (report: CommunityReport, resolution: ReportResolution, note: string) => void;
  onDismiss: (report: CommunityReport, note: string) => void;
  onReopen: (report: CommunityReport) => void;
};

function ReportDetails({ report, locked, onStartReview, onResolve, onDismiss, onReopen }: ReportDetailsProps) {
  const uid = useId();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [resolution, setResolution] = useState<ReportResolution>("no-action");
  const [note, setNote] = useState("");

  // Move focus to the details when a report is opened from the queue.
  useEffect(() => {
    setResolution("no-action");
    setNote("");
    if (report) headingRef.current?.focus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [report?.id]);

  if (!report) {
    return (
      <section aria-labelledby={`${uid}-empty`} className={`${card} flex items-center justify-center`}>
        <h2 id={`${uid}-empty`} className="text-sm text-zinc-700 dark:text-zinc-300">
          Select a report from the queue to review it.
        </h2>
      </section>
    );
  }

  const isOpen = report.status === "pending" || report.status === "in-review";

  function handleResolve(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (report) onResolve(report, resolution, note.trim());
  }

  return (
    <section aria-labelledby={`${uid}-heading`} className={`${card} space-y-5`}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h2
          id={`${uid}-heading`}
          ref={headingRef}
          tabIndex={-1}
          className={`rounded text-lg font-semibold text-zinc-950 dark:text-zinc-50 ${focusRing}`}
        >
          Report details
        </h2>
        <StatusBadge status={report.status} />
      </div>

      <dl className="grid gap-4 text-sm sm:grid-cols-2">
        <div>
          <dt className="font-medium text-zinc-700 dark:text-zinc-300">Reason</dt>
          <dd className="mt-1 text-zinc-950 dark:text-zinc-50">{REPORT_REASON_LABELS[report.reason]}</dd>
        </div>
        <div>
          <dt className="font-medium text-zinc-700 dark:text-zinc-300">Reported by</dt>
          <dd className="mt-1 text-zinc-950 dark:text-zinc-50">
            {report.reportedBy} · <time dateTime={report.reportedAt}>{formatDate(report.reportedAt)}</time>
          </dd>
        </div>
        <div className="sm:col-span-2">
          <dt className="font-medium text-zinc-700 dark:text-zinc-300">Discussion</dt>
          <dd className="mt-1 flex flex-wrap items-center gap-2 text-zinc-950 dark:text-zinc-50">
            <Link href={`/community/discussions/${encodeURIComponent(report.discussionId)}`} className={`rounded text-teal-700 underline dark:text-teal-300 ${focusRing}`}>
              {report.discussionTitle}
            </Link>
            {locked && <LockedBadge />}
          </dd>
        </div>
        <div className="sm:col-span-2">
          <dt className="font-medium text-zinc-700 dark:text-zinc-300">
            Reported {report.commentId ? "reply" : "content"}
          </dt>
          <dd className="mt-1">
            <blockquote className="rounded-lg border-l-4 border-zinc-300 bg-zinc-50 p-3 text-zinc-800 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200">
              {report.excerpt}
            </blockquote>
          </dd>
        </div>
        {report.details && (
          <div className="sm:col-span-2">
            <dt className="font-medium text-zinc-700 dark:text-zinc-300">Reporter notes</dt>
            <dd className="mt-1 text-zinc-950 dark:text-zinc-50">{report.details}</dd>
          </div>
        )}
        {!isOpen && (
          <>
            <div>
              <dt className="font-medium text-zinc-700 dark:text-zinc-300">Outcome</dt>
              <dd className="mt-1 text-zinc-950 dark:text-zinc-50">
                {report.resolution ? REPORT_RESOLUTION_LABELS[report.resolution] : REPORT_STATUS_LABELS[report.status]}
              </dd>
            </div>
            <div>
              <dt className="font-medium text-zinc-700 dark:text-zinc-300">Reviewed</dt>
              <dd className="mt-1 text-zinc-950 dark:text-zinc-50">
                {report.reviewer ?? "—"} · {formatDate(report.updatedAt)}
              </dd>
            </div>
            {report.resolutionNote && (
              <div className="sm:col-span-2">
                <dt className="font-medium text-zinc-700 dark:text-zinc-300">Moderator note</dt>
                <dd className="mt-1 text-zinc-950 dark:text-zinc-50">{report.resolutionNote}</dd>
              </div>
            )}
          </>
        )}
      </dl>

      {isOpen ? (
        <form onSubmit={handleResolve} aria-labelledby={`${uid}-action-heading`} className="space-y-4 border-t border-zinc-200 pt-5 dark:border-zinc-800">
          <h3 id={`${uid}-action-heading`} className="text-base font-semibold text-zinc-950 dark:text-zinc-50">
            Review action
          </h3>
          {report.status === "pending" && (
            <button type="button" onClick={() => onStartReview(report)} className={secondaryButton}>
              Start review
            </button>
          )}
          <div className="flex flex-col gap-1">
            <label htmlFor={`${uid}-resolution`} className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
              Resolution
            </label>
            <select
              id={`${uid}-resolution`}
              value={resolution}
              onChange={(e) => setResolution(e.target.value as ReportResolution)}
              className={`rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 ${focusRing}`}
            >
              {(Object.keys(REPORT_RESOLUTION_LABELS) as ReportResolution[]).map((key) => (
                <option key={key} value={key}>
                  {REPORT_RESOLUTION_LABELS[key]}
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor={`${uid}-note`} className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
              Moderator note <span className="font-normal text-zinc-700 dark:text-zinc-300">(optional)</span>
            </label>
            <textarea
              id={`${uid}-note`}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={3}
              className={`rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 ${focusRing}`}
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="submit" className={primaryButton}>
              Resolve report
            </button>
            <button type="button" onClick={() => onDismiss(report, note.trim())} className={secondaryButton}>
              Dismiss
            </button>
          </div>
        </form>
      ) : (
        <div className="border-t border-zinc-200 pt-5 dark:border-zinc-800">
          <button type="button" onClick={() => onReopen(report)} className={secondaryButton}>
            Reopen report
          </button>
        </div>
      )}
    </section>
  );
}
