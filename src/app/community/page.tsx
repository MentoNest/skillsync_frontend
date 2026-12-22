import CommunityDiscussionFeedClient from "@/components/community/CommunityDiscussionFeedClient";

const CATEGORIES = ["Mentorship", "Engineering", "Design", "Career"] as const;

export default function CommunityPage() {
  return (
    <main className="min-h-screen bg-zinc-50 px-6 py-16 dark:bg-black sm:py-20">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8">
        <section className="overflow-hidden rounded-3xl bg-gradient-to-r from-teal-700 via-teal-600 to-emerald-500 px-6 py-10 text-white shadow-sm sm:px-10">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-50/90">Community</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Learn and grow together</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-teal-50/90">
            Ask questions, share experiences, and connect with mentors and mentees.
          </p>
        </section>

        <CommunityDiscussionFeedClient />
      </div>
    </main>
  );
}
