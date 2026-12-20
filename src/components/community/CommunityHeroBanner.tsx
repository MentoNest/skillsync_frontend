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
    <section className="overflow-hidden rounded-3xl bg-gradient-to-r from-teal-700 via-teal-600 to-emerald-500 px-6 py-10 text-white shadow-sm sm:px-10 sm:py-12">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-50/90">Community</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h1>
        <p className="mt-4 text-base leading-7 text-teal-50/90">{description}</p>
        <div className="mt-6">
          <StartDiscussionButton onClick={onStartDiscussion} />
        </div>
      </div>
    </section>
  );
}
