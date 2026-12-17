import Link from "next/link";

type Resource = {
  title: string;
  description: string;
  category: string;
  href: string;
  ctaLabel: string;
};

const resources: Resource[] = [
  {
    title: "Frontend Development Path",
    description:
      "Master modern web development with hands-on lessons in HTML, CSS, React, and Next.js.",
    category: "Development",
    href: "/resources/frontend-development-path",
    ctaLabel: "Explore path",
  },
  {
    title: "Career Growth Playbook",
    description:
      "Learn how to set goals, build your personal brand, and navigate your next career move.",
    category: "Career",
    href: "/resources/career-growth-playbook",
    ctaLabel: "Read guide",
  },
  {
    title: "Interview Preparation Kit",
    description:
      "Practice with real-world questions, mock interview tips, and frameworks that help you stand out.",
    category: "Interview Prep",
    href: "/resources/interview-preparation-kit",
    ctaLabel: "Start preparing",
  },
];

function ResourceCard({
  title,
  description,
  category,
  href,
  ctaLabel,
}: Resource) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-950">
      <span className="inline-flex w-fit items-center rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700 dark:bg-teal-950/40 dark:text-teal-300">
        {category}
      </span>
      <h3 className="mt-4 text-xl font-semibold text-zinc-950 dark:text-zinc-50">
        {title}
      </h3>
      <p className="mt-3 flex-1 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
        {description}
      </p>
      <Link
        href={href}
        className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-teal-700 transition-colors hover:text-teal-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700 dark:text-teal-300 dark:hover:text-teal-200"
      >
        {ctaLabel}
        <span className="sr-only">: {title}</span>
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M5 12h14" />
          <path d="m12 5 7 7-7 7" />
        </svg>
      </Link>
    </article>
  );
}

export default function LearningResources() {
  return (
    <section
      aria-labelledby="learning-resources-heading"
      className="w-full bg-white px-6 py-16 sm:py-20 dark:bg-zinc-950"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-700 dark:text-teal-300">
              Learning resources
            </p>
            <h2
              id="learning-resources-heading"
              className="mt-3 text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl dark:text-zinc-50"
            >
              Learning paths built for your next step
            </h2>
            <p className="mt-4 text-base leading-7 text-zinc-600 dark:text-zinc-400">
              Explore curated paths and career-development materials designed to
              help you build skills that matter.
            </p>
          </div>
          <Link
            href="/resources"
            className="inline-flex w-fit items-center justify-center rounded-full border border-zinc-300 px-5 py-2.5 text-sm font-semibold text-zinc-900 transition-colors hover:bg-zinc-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 dark:border-zinc-700 dark:text-zinc-100 dark:hover:bg-zinc-900"
          >
            Browse all resources
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {resources.map((resource) => (
            <ResourceCard key={resource.title} {...resource} />
          ))}
        </div>
      </div>
    </section>
  );
}
