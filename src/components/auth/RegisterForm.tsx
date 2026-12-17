"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import FormField, { submitClassName } from "@/components/auth/FormField";
import SocialAuthButtons from "@/components/auth/SocialAuthButtons";
import {
  readForm,
  validateRegister,
  type FieldErrors,
  type RegisterValues,
} from "@/lib/auth-validation";

export default function RegisterForm() {
  const [errors, setErrors] = useState<FieldErrors<RegisterValues>>({});

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = readForm(event.currentTarget, ["fullName", "email", "password", "confirmPassword"]);
    setErrors(validateRegister(values));
  }

  return (
    <>
      <h1 className="text-2xl font-semibold tracking-tight">Create your account</h1>
      <form method="post" noValidate onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
        <FormField id="fullName" name="fullName" error={errors.fullName} type="text" label="Full name" autoComplete="name" required />
        <FormField id="email" name="email" error={errors.email} type="email" label="Email" autoComplete="email" required />
        <FormField id="password" name="password" error={errors.password} type="password" label="Password" autoComplete="new-password" required />
        <FormField id="confirmPassword" name="confirmPassword" error={errors.confirmPassword} type="password" label="Confirm password" autoComplete="new-password" required />
        <button type="submit" className={submitClassName}>
          Create Account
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
