import { redirect } from "next/navigation";

type DiscussionPageProps = {
  params: Promise<{ id: string }>;
};

export default async function DiscussionPage({ params }: DiscussionPageProps) {
  const { id } = await params;
  redirect(`/community/discussions/${encodeURIComponent(id)}`);
}
