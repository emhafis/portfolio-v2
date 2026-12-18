import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ActivityForm } from "@/components/admin/activity-form";
import { AdminPageHeader } from "@/components/admin/page-header";
import { getActivityById } from "@/lib/data/activities";

export const instant = false;

export const metadata: Metadata = {
  title: "Edit Aktivitas | Admin CMS",
};

export default async function EditActivityPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const activityId = Number(id);

  if (!Number.isInteger(activityId) || activityId < 1) {
    notFound();
  }

  const activity = await getActivityById(activityId);

  if (!activity) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <AdminPageHeader
        eyebrow="Activities"
        title="Edit Aktivitas"
        description={`Perbarui aktivitas "${activity.title}".`}
      />
      <ActivityForm activity={activity} nextOrder={activity.order} />
    </div>
  );
}
