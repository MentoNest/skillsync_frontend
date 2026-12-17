"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { roleHome, type Role } from "@/lib/auth/session";
import { useAuth } from "@/lib/auth/useAuth";

export default function ProtectedRoute({
  role,
  children,
}: {
  role: Role;
  children: React.ReactNode;
}) {
  const { status, user } = useAuth();
  const router = useRouter();
  const allowed = user?.role === role;

  useEffect(() => {
    if (status === "unauthenticated") router.replace("/login");
    else if (user && user.role !== role) router.replace(roleHome[user.role]);
  }, [status, user, role, router]);

  if (!allowed) {
    return (
      <p role="status" className="p-8 text-center text-sm">
        Checking access…
      </p>
    );
  }
  return children;
}
