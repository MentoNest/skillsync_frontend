import type { Metadata } from "next";
import ResourcesExplorer from "@/components/resources/ResourcesExplorer";
import ResourcesHero from "@/components/resources/ResourcesHero";

export const metadata: Metadata = {
  title: "Learning Resources | SkillSync",
  description: "Resume templates, video tutorials, career guides and tools.",
};

export default function ResourcesPage() {
  return (
    <main className="flex flex-1 flex-col">
      <ResourcesHero />
      <ResourcesExplorer />
    </main>
  );
}
