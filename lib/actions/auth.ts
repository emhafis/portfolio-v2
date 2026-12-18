"use server";

import { redirect } from "next/navigation";
import {
  getAdminEmail,
  getAdminPasswordHash,
  isAdminAuthConfigured,
} from "@/lib/auth/config";
import { timingSafeStringEqual, verifyPassword } from "@/lib/auth/password";
import {
  createAdminSession,
  destroyAdminSession,
} from "@/lib/auth/session";

export type LoginActionState = {
  error?: string;
};

export async function loginAction(
  _previousState: LoginActionState | undefined,
  formData: FormData,
): Promise<LoginActionState> {
  if (!isAdminAuthConfigured()) {
    return {
      error:
        "Login admin belum dikonfigurasi. Jalankan npm run admin:setup terlebih dahulu.",
    };
  }

  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { error: "Email dan password wajib diisi." };
  }

  const adminEmail = getAdminEmail();
  const passwordHash = getAdminPasswordHash();

  if (!adminEmail || !passwordHash) {
    return { error: "Konfigurasi autentikasi admin tidak lengkap." };
  }

  const emailMatches = timingSafeStringEqual(
    email.toLowerCase(),
    adminEmail,
  );
  const passwordMatches = await verifyPassword(password, passwordHash);

  if (!emailMatches || !passwordMatches) {
    return { error: "Email atau password salah." };
  }

  await createAdminSession(adminEmail);
  redirect("/admin");
}

export async function logoutAction(): Promise<void> {
  await destroyAdminSession();
  redirect("/admin/login");
}
