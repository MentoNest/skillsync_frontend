import CommunityDiscussions from "@/components/community/CommunityDiscussions";
import CommunityHeroBanner from "@/components/community/CommunityHeroBanner";
import CommunitySidebar from "@/components/community/CommunitySidebar";
import { communityDiscussions } from "@/components/community/communityDiscussions";

export default function CommunityPage() {
  return (
    <main className="min-h-screen bg-zinc-50 px-6 py-16 dark:bg-black sm:py-20">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8">
        <CommunityHeroBanner
          title="Learn and grow together"
          description="Ask questions, share experiences, and connect with mentors and mentees."
        />

        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <div id="community-feed">
            <CommunityDiscussions discussions={communityDiscussions} />
          </div>
          <CommunitySidebar />
        </div>
      </div>

      <StartDiscussionModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onPublish={handlePublish}
        categories={CATEGORIES}
      />
    </main>
  );
}

export default function CommunityPage() {
  return (
    <CommunityProvider
      initialState={{ discussions: DISCUSSIONS, categories: CATEGORIES, events: EVENTS }}
    >
      <CommunityPageContent />
    </CommunityProvider>
  );
}
