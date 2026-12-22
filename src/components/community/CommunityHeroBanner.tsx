import Link from "next/link";
import StartDiscussionButton from "./StartDiscussionButton";

type Props = {
  title?: string;
  description?: string;
  onStartDiscussion?: () => void;
};

export default function CommunityHeroBanner({
  title = "Connect with the SkillSync community",
  description = "Ask questions, share wins, and learn from mentors and mentees across the platform.",
  onStartDiscussion,
}: Props) {
  return (
    <section aria-labelledby="community-hero-heading" className="overflow-hidden rounded-3xl bg-gradient-to-r from-teal-800 via-teal-700 to-emerald-800 px-6 py-10 text-white shadow-sm sm:px-10 sm:py-12">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-50">Community</p>
        <h1 id="community-hero-heading" className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h1>
        <p className="mt-4 text-base leading-7 text-teal-50">{description}</p>
        <div className="mt-6">
          {onStartDiscussion ? (
            <StartDiscussionButton onClick={onStartDiscussion} />
          ) : (
            <Link
              href="/community#community-feed"
              className="inline-flex items-center justify-center rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-teal-800 shadow-sm transition-colors hover:bg-teal-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none"
            >
              Explore discussions
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
