import type { Metadata } from "next";
import Link from "next/link";
import CommunityModerationPanel from "@/components/admin/CommunityModerationPanel";

export const metadata: Metadata = {
  title: "Community moderation | SkillSync Admin",
};

export default function CommunityModerationPage() {
  return (
    <main className="min-h-screen bg-zinc-50 px-6 py-16 dark:bg-black sm:py-20">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8">
        <div>
          <Link
            href="/admin"
            className="text-sm font-semibold text-teal-700 hover:text-teal-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700 dark:text-teal-300 dark:hover:text-teal-200 dark:focus-visible:outline-teal-300"
          >
            <span aria-hidden="true">&larr;</span> Back to admin
          </Link>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
            Community moderation
          </h1>
          <p className="mt-2 text-sm text-zinc-700 dark:text-zinc-300">
            Review reported content, record outcomes, and pin or lock discussions.
          </p>
        </div>
        <CommunityModerationPanel />
      </div>
    </main>
  );
}
