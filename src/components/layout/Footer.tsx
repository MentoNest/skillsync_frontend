import Link from "next/link";

const navigation = [
  { href: "/", label: "Home" },
  { href: "/mentors", label: "Discover Mentors" },
  { href: "/resources", label: "Resources" },
  { href: "/login", label: "Login" },
  { href: "/register", label: "Register" },
];

const social = [
  { href: "https://github.com/MentoNest", label: "GitHub" },
  { href: "https://github.com/MentoNest/skillsync_frontend", label: "Source code" },
];

const linkClassName =
  "inline-block rounded py-1 text-sm text-zinc-600 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-teal-700 dark:text-zinc-400";

export default function Footer() {
  return (
    <footer className="w-full border-t border-zinc-200 bg-white px-6 py-10 dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <Link href="/" className="text-lg font-semibold text-teal-700 dark:text-teal-300">
          SkillSync
        </Link>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClassName}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <ul aria-label="Social links" className="flex flex-wrap gap-x-5 gap-y-2">
          {social.map((item) => (
            <li key={item.href}>
              <a href={item.href} target="_blank" rel="noopener noreferrer" className={linkClassName}>
                {item.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <p className="mx-auto mt-8 w-full max-w-6xl text-xs text-zinc-600 dark:text-zinc-400">
        © {new Date().getFullYear()} SkillSync. All rights reserved.
      </p>
    </footer>
  );
}
