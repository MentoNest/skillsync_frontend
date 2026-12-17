import QuickAccessCard, {
  type QuickAccessCategory,
} from "@/components/resources/QuickAccessCard";

export const quickAccessCategories: QuickAccessCategory[] = [
  { title: "Resume Templates", description: "Layouts to help you present your experience clearly." },
  { title: "Video Tutorials", description: "Walkthroughs you can follow at your own pace." },
  { title: "Career Guides", description: "Advice on planning and growing your career." },
  { title: "Downloadable Tools", description: "Worksheets and checklists to keep and reuse." },
];

export default function QuickAccess({ categories }: { categories: QuickAccessCategory[] }) {
  return (
    <section aria-labelledby="quick-access-heading">
      <h2 id="quick-access-heading" className="text-2xl font-semibold tracking-tight">
        Quick Access
      </h2>
      {categories.length > 0 ? (
        <ul className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <li key={category.title}>
              <QuickAccessCard {...category} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-6 text-sm text-zinc-600 dark:text-zinc-400">
          No resources match your search.
        </p>
      )}
    </section>
  );
}
