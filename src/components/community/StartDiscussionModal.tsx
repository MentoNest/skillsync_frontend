"use client";

import { useEffect, useId, useRef } from "react";
import DiscussionCreationForm, {
  type NewDiscussion,
} from "./DiscussionCreationForm";

export type { NewDiscussion };

type Props = {
  open: boolean;
  onClose: () => void;
  onPublish: (discussion: NewDiscussion) => void | Promise<void>;
  categories?: string[];
  isSubmitting?: boolean;
  submitError?: string | null;
};

const DEFAULT_CATEGORIES = ["Mentorship", "Engineering", "Design", "Career"];

export default function StartDiscussionModal({
  open,
  onClose,
  onPublish,
  categories = DEFAULT_CATEGORIES,
  isSubmitting = false,
  submitError = null,
}: Props) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  const uid = useId().replace(/:/g, "");
  const headingId = `${uid}-heading`;

  useEffect(() => {
    if (!open) return;

    const previouslyFocused =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        if (!isSubmitting) onCloseRef.current();
        return;
      }
      if (event.key !== "Tab") return;

      const dialog = dialogRef.current;
      if (!dialog) return;
      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [contenteditable="true"], [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.getClientRects().length > 0);
      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      const focusIsOutside = !(active instanceof Node) || !dialog.contains(active);

      if (event.shiftKey && (focusIsOutside || active === first)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (focusIsOutside || active === last)) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previouslyFocused && document.contains(previouslyFocused)) {
        previouslyFocused.focus();
      }
    };
  }, [open]);

  if (!open) return null;

  function handleClose() {
    if (isSubmitting) return;
    onClose();
  }

  async function handlePublish(discussion: NewDiscussion) {
    await onPublish(discussion);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div aria-hidden="true" onClick={handleClose} className="absolute inset-0 bg-zinc-950/60" />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={headingId}
        className="relative max-h-[calc(100dvh-2rem)] w-full max-w-lg overflow-y-auto rounded-2xl border border-zinc-200 bg-white p-6 shadow-xl dark:border-zinc-800 dark:bg-zinc-950 sm:max-h-[calc(100dvh-3rem)] sm:max-w-2xl sm:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <h2 id={headingId} className="text-xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
            Start a discussion
          </h2>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close"
            className="-mr-2 -mt-2 flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-100 dark:focus-visible:outline-teal-300"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <div className="mt-6">
          {submitError && (
            <div
              role="alert"
              className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-200"
            >
              <span className="font-medium">Could not publish discussion.</span>{" "}
              {submitError}
            </div>
          )}
          <DiscussionCreationForm
            categories={categories}
            onSubmit={handlePublish}
            onCancel={handleClose}
            autoFocusTitle
            showAttachmentsPlaceholder
            isSubmitting={isSubmitting}
          />
        </div>
      </div>
    </div>
  );
}
