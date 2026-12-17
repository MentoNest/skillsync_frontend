"use client";

import { useState } from "react";

export type SocialProvider = "google" | "facebook";

const providers: { id: SocialProvider; label: string; icon: React.ReactNode }[] = [
  {
    id: "google",
    label: "Google",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5">
        <path fill="#4285F4" d="M22 12.2c0-.7-.1-1.4-.2-2H12v3.9h5.6a4.8 4.8 0 0 1-2.1 3.1v2.6h3.4c2-1.8 3.1-4.5 3.1-7.6Z" />
        <path fill="#34A853" d="M12 22c2.8 0 5.2-.9 6.9-2.5l-3.4-2.6c-.9.6-2.1 1-3.5 1-2.7 0-5-1.8-5.8-4.3H2.7v2.7A10 10 0 0 0 12 22Z" />
        <path fill="#FBBC05" d="M6.2 13.6a6 6 0 0 1 0-3.2V7.7H2.7a10 10 0 0 0 0 8.6l3.5-2.7Z" />
        <path fill="#EA4335" d="M12 6.1c1.5 0 2.9.5 4 1.5l3-3A10 10 0 0 0 2.7 7.7l3.5 2.7C7 7.9 9.300 6.100 12 6.1Z" />
      </svg>
    ),
  },
  {
    id: "facebook",
    label: "Facebook",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="#1877F2">
        <path d="M24 12a12 12 0 1 0-13.900 11.900v-8.400H7.100V12h3V9.400c0-3 1.800-4.700 4.500-4.700 1.300 0 2.700.200 2.700.200v3h-1.500c-1.500 0-2 .900-2 1.900V12h3.300l-.5 3.500h-2.800v8.400A12 12 0 0 0 24 12Z" />
      </svg>
    ),
  },
];

type SocialAuthButtonsProps = {
  /** Start a provider flow. Until one is supplied, a notice is shown instead. */
  onSelect?: (provider: SocialProvider) => void;
};

export default function SocialAuthButtons({ onSelect }: SocialAuthButtonsProps) {
  const [notice, setNotice] = useState("");

  return (
    <div className="mt-6">
      <div className="flex items-center gap-3 text-xs uppercase text-zinc-500">
        <span aria-hidden="true" className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
        or
        <span aria-hidden="true" className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
      </div>
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {providers.map((provider) => (
          <button
            key={provider.id}
            type="button"
            onClick={() =>
              onSelect
                ? onSelect(provider.id)
                : setNotice(`${provider.label} sign-in is not available yet.`)
            }
            className="inline-flex items-center justify-center gap-2 rounded-full border border-zinc-300 px-4 py-2.5 text-sm font-semibold hover:bg-zinc-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 dark:border-zinc-700 dark:hover:bg-zinc-900"
          >
            {provider.icon}
            Continue with {provider.label}
          </button>
        ))}
      </div>
      <p role="status" className="mt-2 text-center text-xs text-zinc-600 dark:text-zinc-400">
        {notice}
      </p>
    </div>
  );
}
