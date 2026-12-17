import Link from "next/link";

export default function CtaSection() {
  return (
    <section
      aria-labelledby="cta-heading"
      className="w-full bg-teal-800 px-6 py-16 text-center text-white sm:py-20"
    >
      <div className="mx-auto max-w-2xl">
        <h2 id="cta-heading" className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Ready to take your next step?
        </h2>
        <p className="mt-4 text-base leading-7 text-teal-50">
          Create your account, or look through our mentors and find the guidance
          that fits your goals.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/register"
            className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-teal-900 hover:bg-teal-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Get started
          </Link>
          <Link
            href="/mentors"
            className="rounded-full border border-white px-6 py-3 text-sm font-semibold text-white hover:bg-teal-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Discover mentors
          </Link>
        </div>
      </div>
    </section>
  );
}
