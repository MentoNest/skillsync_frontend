import type { MentorAvailability } from "@/types/mentor";

const availabilityStyles: Record<MentorAvailability, string> = {
  Available:
    "bg-emerald-50 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300",
  Busy: "bg-amber-50 text-amber-800 dark:bg-amber-950/50 dark:text-amber-300",
  "Fully Booked":
    "bg-rose-50 text-rose-800 dark:bg-rose-950/50 dark:text-rose-300",
};

const indicatorStyles: Record<MentorAvailability, string> = {
  Available: "bg-emerald-600 dark:bg-emerald-400",
  Busy: "bg-amber-600 dark:bg-amber-400",
  "Fully Booked": "bg-rose-600 dark:bg-rose-400",
};

type MentorAvailabilityBadgeProps = {
  availability: MentorAvailability;
};

export default function MentorAvailabilityBadge({
  availability,
}: MentorAvailabilityBadgeProps) {
  return (
    <span
      role="status"
      className={`inline-flex w-fit items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${availabilityStyles[availability]}`}
    >
      <span
        aria-hidden="true"
        className={`h-2 w-2 rounded-full ${indicatorStyles[availability]}`}
      />
      {availability}
    </span>
  );
}
