export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="grid flex-1 grid-cols-1 lg:grid-cols-2">
      <div className="flex min-w-0 items-center justify-center px-4 py-12 sm:px-6">
        <div className="w-full max-w-md">{children}</div>
      </div>
      <aside
        aria-label="Mentor highlight"
        className="hidden min-w-0 flex-col justify-center bg-gradient-to-br from-purple-700 via-purple-800 to-indigo-900 px-12 py-16 text-white lg:flex"
      >
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-200">
          Mentor highlight
        </p>
        <figure className="mt-6 max-w-md">
          <blockquote className="text-2xl font-semibold leading-snug">
            “I help designers build strong portfolios, sharpen product thinking,
            and grow into leadership.”
          </blockquote>
          <figcaption className="mt-6 text-sm text-purple-100">
            Maya Chen, Senior Product Designer
          </figcaption>
        </figure>
      </aside>
    </main>
  );
}
