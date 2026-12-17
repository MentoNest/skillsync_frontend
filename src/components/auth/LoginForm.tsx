"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import FormField, { submitClassName } from "@/components/auth/FormField";
import SocialAuthButtons from "@/components/auth/SocialAuthButtons";
import {
  readForm,
  validateLogin,
  type FieldErrors,
  type LoginValues,
} from "@/lib/auth-validation";

export default function LoginForm() {
  const [errors, setErrors] = useState<FieldErrors<LoginValues>>({});

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = readForm(event.currentTarget, ["email", "password"]);
    setErrors(validateLogin(values));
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
        <button type="submit" className={submitClassName}>
          Log in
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
