import Link from "next/link";
import LearningResources from "@/components/landing/LearningResources";
import PlatformStats from "@/components/landing/PlatformStats";
import Testimonials from "@/components/landing/Testimonials";
import WhyChooseUs from "@/components/landing/WhyChooseUs";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      <WhyChooseUs />
      <section
        aria-labelledby="mentor-section-heading"
        className="w-full bg-teal-50 px-6 py-12 dark:bg-teal-950/20"
      >
        <div className="mx-auto flex w-full max-w-6xl flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <h2
              id="mentor-section-heading"
              className="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50"
            >
              Learn with a mentor
            </h2>
            <p className="mt-2 text-zinc-600 dark:text-zinc-400">
              Find guidance from experienced professionals in your field.
            </p>
          </div>
          <Link
            href="/mentors"
            className="inline-flex items-center justify-center rounded-full bg-teal-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 dark:bg-teal-500 dark:text-zinc-950 dark:hover:bg-teal-400"
          >
            Browse mentors
          </Link>
        </div>
      </section>
      <LearningResources />
      <PlatformStats />
      <Testimonials />
    </main>
  );
}
