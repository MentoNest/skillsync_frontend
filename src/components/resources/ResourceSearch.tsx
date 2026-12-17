type ResourceSearchProps = {
  value: string;
  onChange: (value: string) => void;
};

export default function ResourceSearch({ value, onChange }: ResourceSearchProps) {
  return (
    <div role="search" className="relative mx-auto w-full max-w-xl">
      <label htmlFor="resource-search" className="sr-only">
        Search resources
      </label>
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-500"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      >
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </svg>
      <input
        id="resource-search"
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search resources..."
        className="w-full rounded-full border border-zinc-300 bg-white py-3 pl-12 pr-4 text-sm text-zinc-950 focus:outline-2 focus:outline-offset-2 focus:outline-purple-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50"
      />
    </div>
  );
}
