"use client";

import { useState } from "react";
import Image from "next/image";

export type MentorAvatarSize = "sm" | "md" | "lg";

export type MentorAvatarProps = {
  src?: string;
  alt: string;
  name: string;
  size?: MentorAvatarSize;
  priority?: boolean;
  className?: string;
};

const sizeClasses: Record<MentorAvatarSize, { container: string; text: string; sizes: string }> = {
  sm: {
    container: "h-12 w-12 sm:h-14 sm:w-14",
    text: "text-base sm:text-lg",
    sizes: "(min-width: 640px) 56px, 48px",
  },
  md: {
    container: "h-14 w-14 sm:h-16 sm:w-16",
    text: "text-lg sm:text-xl",
    sizes: "(min-width: 640px) 64px, 56px",
  },
  lg: {
    container: "h-16 w-16 sm:h-20 sm:w-20",
    text: "text-xl sm:text-2xl",
    sizes: "(min-width: 640px) 80px, 64px",
  },
};

function getInitials(name: string): string {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  if (parts.length === 0) {
    return "?";
  }

  return parts
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

export default function MentorAvatar({
  src,
  alt,
  name,
  size = "md",
  priority = false,
  className = "",
}: MentorAvatarProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const { container, text, sizes } = sizeClasses[size];
  const showImage = Boolean(src) && failedSrc !== src;
  const initials = getInitials(name);

  if (showImage && src) {
    return (
      <div
        className={`relative shrink-0 overflow-hidden rounded-full bg-teal-100 ring-1 ring-zinc-200 dark:bg-teal-950 dark:ring-zinc-800 ${container} ${className}`}
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover"
          onError={() => setFailedSrc(src)}
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={`flex shrink-0 items-center justify-center rounded-full bg-teal-100 font-semibold text-teal-800 ring-1 ring-teal-200/70 dark:bg-teal-950 dark:text-teal-200 dark:ring-teal-900 ${container} ${text} ${className}`}
    >
      <span aria-hidden="true">{initials}</span>
    </div>
  );
}
