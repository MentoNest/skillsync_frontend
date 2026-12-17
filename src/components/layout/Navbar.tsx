"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { roleHome } from "@/lib/auth/session";
import { useAuth } from "@/lib/auth/useAuth";

const links = [
  { href: "/", label: "Home" },
  { href: "/mentors", label: "Discover Mentors" },
  { href: "/#how-it-works", label: "How It Works" },
  { href: "/resources", label: "Resources" },
];

const linkClassName =
  "block rounded-md px-3 py-2 text-sm font-medium focus-visible:outline-2 focus-visible:outline-teal-700";

export default function Navbar() {
  const pathname = usePathname();
  const { status, user, logout } = useAuth();
  const [open, setOpen] = useState(false);

  function isActive(href: string) {
    if (href.includes("#")) return false;
    return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
  }

  function navLink(href: string, label: string) {
    const active = isActive(href);
    return (
      <li key={href}>
        <Link
          href={href}
          onClick={() => setOpen(false)}
          aria-current={active ? "page" : undefined}
          className={`${linkClassName} ${active ? "bg-teal-50 text-teal-800 dark:bg-teal-950/40 dark:text-teal-300" : "hover:text-teal-700"}`}
        >
          {label}
        </Link>
      </li>
    );
  }

  return (
    <header className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
      <nav
        aria-label="Main"
        onKeyDown={(event) => {
          if (event.key === "Escape") setOpen(false);
        }}
        className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-2 px-6 py-3"
      >
        <Link href="/" onClick={() => setOpen(false)} className="text-lg font-semibold text-teal-700 dark:text-teal-300">
          SkillSync
        </Link>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="main-menu"
          onClick={() => setOpen((value) => !value)}
          className="rounded-md border border-zinc-300 px-3 py-1.5 text-sm font-medium lg:hidden dark:border-zinc-700"
        >
          {open ? "Close menu" : "Menu"}
        </button>
        <ul
          id="main-menu"
          className={`${open ? "flex" : "hidden"} w-full flex-col gap-1 lg:flex lg:w-auto lg:flex-row lg:items-center`}
        >
          {links.map((link) => navLink(link.href, link.label))}
          {status === "unauthenticated" ? (
            <>
              {navLink("/login", "Login")}
              {navLink("/register", "Register")}
            </>
          ) : null}
          {user ? (
            <>
              {navLink(roleHome[user.role], "Dashboard")}
              <li>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    logout();
                  }}
                  className={`${linkClassName} w-full text-left hover:text-teal-700`}
                >
                  Log out
                </button>
              </li>
            </>
          ) : null}
        </ul>
      </nav>
    </header>
  );
}
