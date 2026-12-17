import type { Metadata } from "next";
import LoginForm from "@/components/auth/LoginForm";

export const metadata: Metadata = { title: "Log in | SkillSync" };

export default function LoginPage() {
  return <LoginForm />;
}
