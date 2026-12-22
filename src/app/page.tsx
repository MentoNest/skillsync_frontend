import Link from "next/link";
import CtaSection from "@/components/landing/CtaSection";
import LandingHero from "@/components/landing/LandingHero";
import LearningResources from "@/components/landing/LearningResources";
import PlatformStats from "@/components/landing/PlatformStats";
import Testimonials from "@/components/landing/Testimonials";
import WhyChooseUs from "@/components/landing/WhyChooseUs";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-zinc-950"
      >
        Skip to main content
      </a>
      <main
        id="main-content"
        tabIndex={-1}
        className="flex min-h-screen w-full min-w-0 flex-col overflow-x-clip break-words"
      >
        <LandingHero />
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
        <CtaSection />
      </main>
      <Footer />
    </>
  );
}
