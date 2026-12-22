import Image from "next/image";

type AuthorAvatarProps = {
  name: string;
  src?: string | null;
  size?: "sm" | "md" | "lg";
  className?: string;
};

const sizePx: Record<NonNullable<AuthorAvatarProps["size"]>, number> = {
  sm: 32,
  md: 40,
  lg: 56,
};

const sizeClasses: Record<NonNullable<AuthorAvatarProps["size"]>, string> = {
  sm: "h-8 w-8 text-xs",
  md: "h-10 w-10 text-sm",
  lg: "h-14 w-14 text-base",
};

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const initials = parts.slice(0, 2).map((p) => p[0]?.toUpperCase() ?? "").join("");
  return initials || "?";
}

export default function AuthorAvatar({ name, src, size = "md", className = "" }: AuthorAvatarProps) {
  const sizeClass = sizeClasses[size];
  if (src) {
    return (
      <Image
        src={src}
        alt={`${name} avatar`}
        width={sizePx[size]}
        height={sizePx[size]}
        sizes={`${sizePx[size]}px`}
        loading="lazy"
        decoding="async"
        className={`${sizeClass} shrink-0 rounded-full object-cover ring-1 ring-zinc-200 dark:ring-zinc-800 ${className}`}
      />
    );
  }

  return (
    <div
      aria-label={`${name} avatar`}
      role="img"
      className={`${sizeClass} inline-flex shrink-0 items-center justify-center rounded-full bg-teal-100 font-semibold text-teal-800 ring-1 ring-teal-200 dark:bg-teal-950 dark:text-teal-200 dark:ring-teal-900 ${className}`}
    >
      <span aria-hidden="true">{getInitials(name)}</span>
    </div>
  );
}
