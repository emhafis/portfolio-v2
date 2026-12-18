import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/admin/login-form";
import { getAdminSession } from "@/lib/auth/session";

export const instant = false;

export const metadata: Metadata = {
  title: "Admin Login | Muhammad Hafidz Arbanov",
  description: "Login panel admin portfolio.",
};

export default async function AdminLoginPage() {
  const session = await getAdminSession();

  if (session) {
    redirect("/admin");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-neutral-50 px-6 py-12 dark:bg-neutral-950">
      <LoginForm />
    </main>
  );
}
