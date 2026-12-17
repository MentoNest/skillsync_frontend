"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import FormField, { submitClassName } from "@/components/auth/FormField";
import SocialAuthButtons from "@/components/auth/SocialAuthButtons";
import {
  readForm,
  validateRegister,
  type FieldErrors,
  type RegisterValues,
} from "@/lib/auth-validation";
import { registerRequest } from "@/lib/auth/api";
import { roleHome, setSession, toSession } from "@/lib/auth/session";

export default function RegisterForm() {
  const [errors, setErrors] = useState<FieldErrors<RegisterValues>>({});

  const [apiError, setApiError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = readForm(event.currentTarget, ["fullName", "email", "password", "confirmPassword"]);
    const nextErrors = validateRegister(values);
    setErrors(nextErrors);
    setApiError("");
    setSuccess("");
    if (Object.keys(nextErrors).length > 0) return;

    const form = event.currentTarget;
    setLoading(true);
    try {
      const session = toSession(
        await registerRequest({
          fullName: values.fullName.trim(),
          email: values.email.trim(),
          password: values.password,
        }),
      );
      if (session) {
        setSession(session);
        router.replace(roleHome[session.user.role]);
        return;
      }
      // No session returned: the account exists but needs a separate login.
      form.reset();
      setSuccess("Account created. You can now log in.");
    } catch (error) {
      setApiError(error instanceof Error ? error.message : "Registration failed.");
    }
    setLoading(false);
  }

  return (
    <>
      <h1 className="text-2xl font-semibold tracking-tight">Create your account</h1>
      <form method="post" noValidate onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
        <FormField id="fullName" name="fullName" error={errors.fullName} type="text" label="Full name" autoComplete="name" required />
        <FormField id="email" name="email" error={errors.email} type="email" label="Email" autoComplete="email" required />
        <FormField id="password" name="password" error={errors.password} type="password" label="Password" autoComplete="new-password" required />
        <FormField id="confirmPassword" name="confirmPassword" error={errors.confirmPassword} type="password" label="Confirm password" autoComplete="new-password" required />
        {apiError ? (
          <p role="alert" className="text-sm text-red-700 dark:text-red-400">
            {apiError}
          </p>
        ) : null}
        <p role="status" className="text-sm text-teal-800 dark:text-teal-300">
          {success}
        </p>
        <button type="submit" disabled={loading} className={submitClassName}>
          {loading ? "Creating account…" : "Create Account"}
        </button>
      </form>
      <SocialAuthButtons />
      <p className="mt-6 text-center text-sm text-zinc-600 dark:text-zinc-400">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-teal-700 underline dark:text-teal-300">
          Log in
        </Link>
      </p>
    </>
  );
}
