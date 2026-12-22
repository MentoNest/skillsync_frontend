"use client";

import type { ButtonHTMLAttributes } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  label?: string;
  focusRing?: "light" | "teal";
};

export default function StartDiscussionButton({
  label = "Start Discussion",
  className = "",
  focusRing = "light",
  ...props
}: Props) {
  return (
    <button
      type="button"
      {...props}
      className={`inline-flex items-center justify-center rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-teal-800 shadow-sm transition-colors hover:bg-teal-50 focus-visible:outline-2 focus-visible:outline-offset-2 ${
        focusRing === "teal"
          ? "focus-visible:outline-teal-700 dark:focus-visible:outline-teal-300"
          : "focus-visible:outline-white dark:focus-visible:outline-teal-300"
      } disabled:cursor-not-allowed disabled:opacity-60 dark:bg-zinc-950 dark:text-teal-200 dark:hover:bg-zinc-900 ${className}`}
    >
      {label}
    </button>
  );
}
