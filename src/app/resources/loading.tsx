const Blocks = ({ count, className, grid }: { count: number; className: string; grid: string }) => (
  <div className={`grid gap-6 ${grid}`}>
    {Array.from({ length: count }, (_, i) => <div key={i} className={`rounded-xl bg-gray-200 motion-safe:animate-pulse ${className}`} />)}
  </div>
);

export default function ResourcesLoading() {
  return (
    <div role="status" className="mx-auto max-w-6xl space-y-10 px-4 py-10">
      <span className="sr-only">Loading resources</span>
      <Blocks count={4} className="h-32" grid="sm:grid-cols-2 lg:grid-cols-4" />
      <Blocks count={3} className="h-72" grid="lg:grid-cols-3" />
      <Blocks count={3} className="h-20" grid="" />
      <Blocks count={2} className="h-48" grid="md:grid-cols-2" />
    </div>
  );
}
