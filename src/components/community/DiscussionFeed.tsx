import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

export default function DiscussionFeed({ children }: Props) {
  return (
    <div className="space-y-4" aria-label="Discussion feed">
      {children}
    </div>
  );
}
