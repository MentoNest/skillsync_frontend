export type QuickAccessCategory = {
  title: string;
  description: string;
};

export default function QuickAccessCard({ title, description }: QuickAccessCategory) {
  return (
    <article className="h-full rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
        {description}
      </p>
    </article>
  );
}
