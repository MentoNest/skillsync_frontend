import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Forgot password | SkillSync" };

export default function ForgotPasswordPage() {
  return (
    <>
      <h1 className="text-2xl font-semibold tracking-tight">Forgot password</h1>
      <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">
        Password reset is not available yet.
      </p>
      <Link href="/login" className="mt-6 inline-block text-sm font-semibold text-teal-700 underline dark:text-teal-300">
        Back to log in
      </Link>
    </>
  );
}
