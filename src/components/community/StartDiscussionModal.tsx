"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { inputClassName } from "@/components/auth/FormField";

export type NewDiscussion = {
  title: string;
  category: string;
  content: string;
  tags: string[];
};

type Props = {
  open: boolean;
  onClose: () => void;
  onPublish: (discussion: NewDiscussion) => void;
  categories?: string[];
};

type Errors = {
  title?: string;
  category?: string;
  content?: string;
};

const DEFAULT_CATEGORIES = ["Mentorship", "Engineering", "Design", "Career"];

const labelClassName = "text-sm font-medium text-zinc-900 dark:text-zinc-100";
const errorClassName = "text-xs text-red-700 dark:text-red-400";
const helperClassName = "text-xs text-zinc-500 dark:text-zinc-400";

export default function StartDiscussionModal({
  open,
  onClose,
  onPublish,
  categories = DEFAULT_CATEGORIES,
}: Props) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");
  const [errors, setErrors] = useState<Errors>({});

  const dialogRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLInputElement>(null);
  const categoryRef = useRef<HTMLSelectElement>(null);
  const contentRef = useRef<HTMLTextAreaElement>(null);
  // Keep the latest onClose in a ref so the open/close effect below only
  // re-runs when `open` changes, not on every parent re-render (which would
  // steal focus back to the Title field and lose the element to restore to).
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  const uid = useId().replace(/:/g, "");
  const headingId = `${uid}-heading`;
  const titleId = `${uid}-title`;
  const categoryId = `${uid}-category`;
  const contentId = `${uid}-content`;
  const tagsId = `${uid}-tags`;
  const tagsHelperId = `${uid}-tags-helper`;
  const attachmentsHelperId = `${uid}-attachments-helper`;

  useEffect(() => {
    if (!open) return;

    const previouslyFocused =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    titleRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setErrors({});
        onCloseRef.current();
        return;
      }
      if (event.key !== "Tab") return;

      const dialog = dialogRef.current;
      if (!dialog) return;
      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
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

  // Closing without publishing keeps the draft for next time; only the
  // validation errors are cleared. Publishing resets the whole form.
  function handleClose() {
    setErrors({});
    onClose();
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors: Errors = {};
    if (!title.trim()) nextErrors.title = "Title is required.";
    if (!category) nextErrors.category = "Category is required.";
    if (!content.trim()) nextErrors.content = "Content is required.";
    setErrors(nextErrors);

    if (nextErrors.title) {
      titleRef.current?.focus();
      return;
    }
    if (nextErrors.category) {
      categoryRef.current?.focus();
      return;
    }
    if (nextErrors.content) {
      contentRef.current?.focus();
      return;
    }

    onPublish({
      title: title.trim(),
      category,
      content: content.trim(),
      tags: [...new Set(tags.split(",").map((tag) => tag.trim()).filter(Boolean))],
    });
    setTitle("");
    setCategory("");
    setContent("");
    setTags("");
    setErrors({});
    onClose();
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
            className="-mr-2 -mt-2 flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 dark:focus-visible:outline-teal-300 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <form noValidate onSubmit={handleSubmit} className="mt-6 flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <label htmlFor={titleId} className={labelClassName}>
              Title
              <span aria-hidden="true" className="text-red-600"> *</span>
            </label>
            <input
              ref={titleRef}
              id={titleId}
              type="text"
              required
              value={title}
              onChange={(event) => {
                setTitle(event.target.value);
                if (errors.title) setErrors((prev) => ({ ...prev, title: undefined }));
              }}
              placeholder="What would you like to discuss?"
              aria-invalid={errors.title ? true : undefined}
              aria-describedby={errors.title ? `${titleId}-error` : undefined}
              className={inputClassName}
            />
            {errors.title ? (
              <p id={`${titleId}-error`} role="alert" className={errorClassName}>
                {errors.title}
              </p>
            ) : null}
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor={categoryId} className={labelClassName}>
              Category
              <span aria-hidden="true" className="text-red-600"> *</span>
            </label>
            <select
              ref={categoryRef}
              id={categoryId}
              required
              value={category}
              onChange={(event) => {
                setCategory(event.target.value);
                if (errors.category) setErrors((prev) => ({ ...prev, category: undefined }));
              }}
              aria-invalid={errors.category ? true : undefined}
              aria-describedby={errors.category ? `${categoryId}-error` : undefined}
              className={inputClassName}
            >
              <option value="">Select a category</option>
              {categories.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {errors.category ? (
              <p id={`${categoryId}-error`} role="alert" className={errorClassName}>
                {errors.category}
              </p>
            ) : null}
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor={contentId} className={labelClassName}>
              Content
              <span aria-hidden="true" className="text-red-600"> *</span>
            </label>
            <textarea
              ref={contentRef}
              id={contentId}
              required
              rows={5}
              value={content}
              onChange={(event) => {
                setContent(event.target.value);
                if (errors.content) setErrors((prev) => ({ ...prev, content: undefined }));
              }}
              placeholder="Share your question or experience…"
              aria-invalid={errors.content ? true : undefined}
              aria-describedby={errors.content ? `${contentId}-error` : undefined}
              className={`${inputClassName} resize-y`}
            />
            {errors.content ? (
              <p id={`${contentId}-error`} role="alert" className={errorClassName}>
                {errors.content}
              </p>
            ) : null}
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor={tagsId} className={labelClassName}>
              Tags
            </label>
            <input
              id={tagsId}
              type="text"
              value={tags}
              onChange={(event) => setTags(event.target.value)}
              placeholder="e.g. mentorship, career-growth"
              aria-describedby={tagsHelperId}
              className={inputClassName}
            />
            <p id={tagsHelperId} className={helperClassName}>
              Separate tags with commas.
            </p>
          </div>

          <div className="flex flex-col gap-1.5">
            <span className={labelClassName}>Attachments</span>
            <div className="flex flex-col items-center gap-2 rounded-2xl border border-dashed border-zinc-300 px-4 py-6 text-center dark:border-zinc-700">
              <button
                type="button"
                disabled
                aria-describedby={attachmentsHelperId}
                className="rounded-full border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-500 disabled:cursor-not-allowed disabled:opacity-60 dark:border-zinc-700 dark:text-zinc-400"
              >
                Add attachments
              </button>
              <p id={attachmentsHelperId} className={helperClassName}>
                Attachments coming soon — file uploads aren&apos;t available yet.
              </p>
            </div>
          </div>

          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={handleClose}
              className="inline-flex items-center justify-center rounded-full border border-zinc-300 px-5 py-2.5 text-sm font-semibold text-zinc-700 transition-colors hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 dark:focus-visible:outline-teal-300 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-900"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-full bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 dark:focus-visible:outline-teal-300"
            >
              Publish
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
