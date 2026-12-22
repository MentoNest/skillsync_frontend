import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  /** True while more items are being loaded into the feed. */
  busy?: boolean;
  label?: string;
};

/** ARIA feed pattern: lets screen-reader users move between articles as they load. */
export default function DiscussionFeed({ children, busy = false, label = "Discussions" }: Props) {
  return (
    <div role="feed" aria-busy={busy} aria-label={label} className="space-y-4">
      {children}
    </div>
  );
}
