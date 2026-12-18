import type { Metadata } from "next";

import { FormAlert } from "@/components/admin/form-field";
import { AdminPageHeader } from "@/components/admin/page-header";
import { SiteSettingsForm } from "@/components/admin/site-settings-form";
import { getSiteSettings } from "@/lib/data/site-settings";

export const instant = false;

export const metadata: Metadata = {
  title: "Site Settings | Admin CMS",
};

export default async function AdminSettingsPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  const [settings, query] = await Promise.all([
    getSiteSettings(),
    searchParams,
  ]);

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <AdminPageHeader
        eyebrow="Sistem"
        title="Site Settings"
        description="Kelola profil, fokus saat ini, media, CV, kontak, dan social links."
      />

      {query.saved === "1" && (
        <FormAlert success="Pengaturan situs berhasil disimpan." />
      )}

      <SiteSettingsForm settings={settings} />
    </div>
  );
}
