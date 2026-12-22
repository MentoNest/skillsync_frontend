import CommunityDiscussionFeedClient from "@/components/community/CommunityDiscussionFeedClient";

export default function CommunityPage() {
  return (
    <main className="min-h-screen bg-zinc-50 px-4 py-10 dark:bg-black sm:px-6 sm:py-16">
      <div className="mx-auto w-full max-w-6xl">
        <CommunityDiscussionFeedClient />
      </div>
    </main>
  );
}
