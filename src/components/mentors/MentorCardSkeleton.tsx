import { memo, type ReactNode } from "react";

export type MentorCardSkeletonProps = {
  showBookmark?: boolean;
  showFeaturedBadge?: boolean;
  className?: string;
};

function MentorCardSkeletonComponent({
  showBookmark = true,
  showFeaturedBadge = false,
  className = "",
}: MentorCardSkeletonProps) {
  return (
    <div
      aria-hidden="true"
      data-testid="mentor-card-skeleton"
      className={`flex h-full flex-col rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`.trim()}
    >
      {/* Header: matches 56px avatar + text-lg (28px) name + mt-1 text-sm (20px) headline */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 flex-1 items-start gap-4">
          <div className="h-14 w-14 shrink-0 rounded-full bg-zinc-200 ring-1 ring-zinc-200/80 motion-safe:animate-pulse dark:bg-zinc-800 dark:ring-zinc-800" />
          <div className="min-w-0 flex-1">
            <div className="flex h-7 items-center">
              <div className="h-5 w-36 max-w-full rounded-md bg-zinc-200 motion-safe:animate-pulse dark:bg-zinc-800" />
            </div>
            <div className="mt-1 flex h-5 items-center">
              <div className="h-4 w-44 max-w-full rounded-md bg-zinc-100 motion-safe:animate-pulse dark:bg-zinc-900" />
            </div>
          </div>
        </div>
        {showFeaturedBadge && (
          <div className="h-6 w-20 shrink-0 rounded-full bg-zinc-100 motion-safe:animate-pulse dark:bg-zinc-900" />
        )}
      </div>

      {/* Details row: matches availability, industry, and experience level 24px pills */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <div className="h-6 w-24 rounded-full bg-zinc-100 motion-safe:animate-pulse dark:bg-zinc-900" />
        <div className="h-6 w-20 rounded-full bg-zinc-100 motion-safe:animate-pulse dark:bg-zinc-900" />
        <div className="h-6 w-16 rounded-full bg-zinc-100 motion-safe:animate-pulse dark:bg-zinc-900" />
      </div>

      {/* Rating & hourly rate row: matches border-y + py-3 + 20px text-sm content (46px total) */}
      <div className="mt-4 flex items-center justify-between gap-4 border-y border-zinc-100 py-3 dark:border-zinc-800/80">
        <div className="flex h-5 items-center gap-1.5">
          <div className="h-4 w-4 rounded-sm bg-zinc-200 motion-safe:animate-pulse dark:bg-zinc-800" />
          <div className="h-4 w-16 rounded-md bg-zinc-200 motion-safe:animate-pulse dark:bg-zinc-800" />
        </div>
        <div className="flex h-5 items-center">
          <div className="h-4 w-14 rounded-md bg-zinc-200 motion-safe:animate-pulse dark:bg-zinc-800" />
        </div>
      </div>

      {/* Bio: matches mt-4 flex-1 text-sm leading-6 (3 x 24px line boxes = 72px) */}
      <div className="mt-4 flex flex-1 flex-col">
        <div className="flex h-6 items-center">
          <div className="h-3.5 w-full rounded-md bg-zinc-100 motion-safe:animate-pulse dark:bg-zinc-900" />
        </div>
        <div className="flex h-6 items-center">
          <div className="h-3.5 w-11/12 rounded-md bg-zinc-100 motion-safe:animate-pulse dark:bg-zinc-900" />
        </div>
        <div className="flex h-6 items-center">
          <div className="h-3.5 w-3/4 rounded-md bg-zinc-100 motion-safe:animate-pulse dark:bg-zinc-900" />
        </div>
      </div>

      {/* Skills: matches mt-5 MentorSkills 24px rounded-full pills */}
      <div className="mt-5 flex flex-wrap gap-2">
        <div className="h-6 w-20 rounded-full bg-zinc-100 motion-safe:animate-pulse dark:bg-zinc-900" />
        <div className="h-6 w-16 rounded-full bg-zinc-100 motion-safe:animate-pulse dark:bg-zinc-900" />
        <div className="h-6 w-24 rounded-full bg-zinc-100 motion-safe:animate-pulse dark:bg-zinc-900" />
        <div className="h-6 w-[4.5rem] rounded-full bg-zinc-100 motion-safe:animate-pulse dark:bg-zinc-900" />
      </div>

      {/* Footer CTA & Bookmark button: matches mt-6 + 20px link + 30px bookmark button */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex h-5 items-center">
          <div className="h-4 w-32 rounded-md bg-zinc-200 motion-safe:animate-pulse dark:bg-zinc-800" />
        </div>
        {showBookmark && (
          <div className="h-[30px] w-[74px] rounded-full border border-zinc-200 bg-zinc-100 motion-safe:animate-pulse dark:border-zinc-800 dark:bg-zinc-900" />
        )}
      </div>
    </div>
  );
}

export const MentorCardSkeleton = memo(MentorCardSkeletonComponent);
export default MentorCardSkeleton;

export type MentorCardSkeletonGridProps = {
  count?: number;
  columnsClassName?: string;
  showBookmark?: boolean;
  label?: string;
  renderItemFooter?: (index: number) => ReactNode;
};

export function MentorCardSkeletonGrid({
  count = 6,
  columnsClassName = "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
  showBookmark = true,
  label = "Loading mentors",
  renderItemFooter,
}: MentorCardSkeletonGridProps) {
  return (
    <div role="status" aria-busy="true" aria-live="polite">
      <span className="sr-only">{label}</span>
      <ul className={`grid gap-6 ${columnsClassName}`.trim()} aria-hidden="true">
        {Array.from({ length: count }, (_, index) => (
          <li
            key={index}
            className={renderItemFooter ? "flex h-full flex-col space-y-3" : "h-full"}
          >
            <div className="flex-1">
              <MentorCardSkeleton showBookmark={showBookmark} />
            </div>
            {renderItemFooter?.(index)}
          </li>
        ))}
      </ul>
    </div>
  );
}
