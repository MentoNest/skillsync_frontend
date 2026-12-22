import Link from "next/link";
import Dashboard from "@/components/auth/Dashboard";

export default function AdminPage() {
  return (
    <>
      <Dashboard role="admin" title="Admin dashboard" />
      <nav aria-label="Admin tools" className="mx-auto w-full max-w-6xl px-6 pb-16">
        <Link
          href="/admin/moderation"
          className="inline-flex items-center rounded-lg bg-teal-700 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 dark:focus-visible:outline-teal-300"
        >
          Community moderation
        </Link>
      </nav>
    </>
  );
}
