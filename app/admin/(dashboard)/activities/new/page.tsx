import type { Metadata } from "next";

import { ActivityForm } from "@/components/admin/activity-form";
import { AdminPageHeader } from "@/components/admin/page-header";
import { getActivities } from "@/lib/data/activities";

export const instant = false;

export const metadata: Metadata = {
  title: "Tambah Aktivitas | Admin CMS",
};

export default async function NewActivityPage() {
  const activities = await getActivities();
  const nextOrder =
    activities.reduce(
      (max, activity) => Math.max(max, activity.order),
      0,
    ) + 1;

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <AdminPageHeader
        eyebrow="Activities"
        title="Tambah Aktivitas"
        description="Isi detail aktivitas dan media pendukungnya."
      />
      <ActivityForm nextOrder={nextOrder} />
    </div>
  );
}
