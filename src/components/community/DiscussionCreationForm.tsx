"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
} from "react";
import { inputClassName } from "@/components/auth/FormField";
import {
  isRichTextEmpty,
  serializeRichText,
} from "@/lib/community/richText";
import RichTextEditor, {
  type RichTextEditorHandle,
} from "./RichTextEditor";

export type NewDiscussion = {
  title: string;
  category: string;
  content: string;
  tags: string[];
};

export type DiscussionCreationFormProps = {
  onSubmit: (discussion: NewDiscussion) => void | Promise<void>;
  onCancel?: () => void;
  categories?: string[];
  initialValues?: {
    title?: string;
    category?: string;
    content?: string;
    tags?: string;
  };
  submitLabel?: string;
  cancelLabel?: string;
  isSubmitting?: boolean;
  autoFocusTitle?: boolean;
  showAttachmentsPlaceholder?: boolean;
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

export function validateDiscussionDraft(draft: {
  title: string;
  category: string;
  content: string;
}): Errors {
  const errors: Errors = {};
  if (!draft.title.trim()) errors.title = "Title is required.";
  if (!draft.category.trim()) errors.category = "Category is required.";
  if (isRichTextEmpty(draft.content)) errors.content = "Content is required.";
  return errors;
}

export default function DiscussionCreationForm({
  onSubmit,
  onCancel,
  categories = DEFAULT_CATEGORIES,
  initialValues,
  submitLabel = "Publish",
  cancelLabel = "Cancel",
  isSubmitting = false,
  autoFocusTitle = false,
  showAttachmentsPlaceholder = false,
}: DiscussionCreationFormProps) {
  const [title, setTitle] = useState(initialValues?.title ?? "");
  const [category, setCategory] = useState(initialValues?.category ?? "");
  const [content, setContent] = useState(initialValues?.content ?? "");
  const [tags, setTags] = useState(initialValues?.tags ?? "");
  const [errors, setErrors] = useState<Errors>({});

  const titleRef = useRef<HTMLInputElement>(null);
  const categoryRef = useRef<HTMLSelectElement>(null);
  const contentRef = useRef<RichTextEditorHandle>(null);

  const uid = useId().replace(/:/g, "");
  const titleId = `${uid}-title`;
  const categoryId = `${uid}-category`;
  const contentLabelId = `${uid}-content-label`;
  const contentId = `${uid}-content`;
  const tagsId = `${uid}-tags`;
  const tagsHelperId = `${uid}-tags-helper`;
  const attachmentsHelperId = `${uid}-attachments-helper`;

  useEffect(() => {
    if (autoFocusTitle) {
      titleRef.current?.focus();
    }
  }, [autoFocusTitle]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors = validateDiscussionDraft({ title, category, content });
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

    await onSubmit({
      title: title.trim(),
      category,
      content: serializeRichText(content),
      tags: [
        ...new Set(
          tags
            .split(",")
            .map((tag) => tag.trim())
            .filter(Boolean),
        ),
      ],
    });

    setTitle("");
    setCategory("");
    setContent("");
    setTags("");
    setErrors({});
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="flex flex-col gap-1.5">
        <label htmlFor={titleId} className={labelClassName}>
          Title
          <span aria-hidden="true" className="text-red-600">
            {" "}
            *
          </span>
        </label>
        <input
          ref={titleRef}
          id={titleId}
          type="text"
          required
          aria-required="true"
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
          <span aria-hidden="true" className="text-red-600">
            {" "}
            *
          </span>
        </label>
        <select
          ref={categoryRef}
          id={categoryId}
          required
          aria-required="true"
          value={category}
          onChange={(event) => {
            setCategory(event.target.value);
            if (errors.category)
              setErrors((prev) => ({ ...prev, category: undefined }));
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
        <label
          id={contentLabelId}
          htmlFor={contentId}
          onClick={() => contentRef.current?.focus()}
          className={labelClassName}
        >
          Content
          <span aria-hidden="true" className="text-red-600">
            {" "}
            *
          </span>
        </label>
        <RichTextEditor
          ref={contentRef}
          id={contentId}
          labelId={contentLabelId}
          value={content}
          onChange={(nextValue) => {
            setContent(nextValue);
            if (errors.content && !isRichTextEmpty(nextValue)) {
              setErrors((prev) => ({ ...prev, content: undefined }));
            }
          }}
          required
          invalid={Boolean(errors.content)}
          describedBy={errors.content ? `${contentId}-error` : undefined}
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

      {showAttachmentsPlaceholder && (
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
      )}

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex items-center justify-center rounded-full border border-zinc-300 px-5 py-2.5 text-sm font-semibold text-zinc-700 transition-colors hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-900 dark:focus-visible:outline-teal-300"
          >
            {cancelLabel}
          </button>
        )}
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center rounded-full bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 dark:focus-visible:outline-teal-300"
        >
          {isSubmitting ? "Publishing…" : submitLabel}
        </button>
      </div>
    </form>
  );
}
