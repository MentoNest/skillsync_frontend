"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import FormField, { submitClassName } from "@/components/auth/FormField";
import SocialAuthButtons from "@/components/auth/SocialAuthButtons";
import {
  readForm,
  validateLogin,
  type FieldErrors,
  type LoginValues,
} from "@/lib/auth-validation";
import { loginRequest } from "@/lib/auth/api";
import { roleHome, setSession, toSession } from "@/lib/auth/session";

export default function LoginForm() {
  const [errors, setErrors] = useState<FieldErrors<LoginValues>>({});

  const [apiError, setApiError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = readForm(event.currentTarget, ["email", "password"]);
    const nextErrors = validateLogin(values);
    setErrors(nextErrors);
    setApiError("");
    if (Object.keys(nextErrors).length > 0) return;

    setLoading(true);
    try {
      const session = toSession(
        await loginRequest({ email: values.email.trim(), password: values.password }),
      );
      if (!session) throw new Error("Unexpected response from the server.");
      setSession(session);
      router.replace(roleHome[session.user.role]);
    } catch (error) {
      setApiError(error instanceof Error ? error.message : "Login failed.");
      setLoading(false);
    }
  }

  return (
    <>
      <h1 className="text-2xl font-semibold tracking-tight">Welcome back</h1>
      <form method="post" noValidate onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
        <FormField id="email" name="email" error={errors.email} type="email" label="Email" autoComplete="email" required />
        <FormField id="password" name="password" error={errors.password} type="password" label="Password" autoComplete="current-password" required />
        <Link href="/forgot-password" className="self-end text-sm text-teal-700 underline dark:text-teal-300">
          Forgot password?
        </Link>
        {apiError ? (
          <p role="alert" className="text-sm text-red-700 dark:text-red-400">
            {apiError}
          </p>
        ) : null}
        <button type="submit" disabled={loading} className={submitClassName}>
          {loading ? "Logging in…" : "Log in"}
        </button>
      </form>
      <SocialAuthButtons />
      <p className="mt-6 text-center text-sm text-zinc-600 dark:text-zinc-400">
        New to SkillSync?{" "}
        <Link href="/register" className="font-semibold text-teal-700 underline dark:text-teal-300">
          Create an account
        </Link>
      </p>
    </>
  );
}
