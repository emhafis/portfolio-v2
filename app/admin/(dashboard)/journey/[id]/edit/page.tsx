import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { AdminPageHeader } from "@/components/admin/page-header";
import { JourneyForm } from "@/components/admin/journey-form";
import { getJourneyItemById } from "@/lib/data/journey";

export const instant = false;

export const metadata: Metadata = {
  title: "Edit Journey | Admin CMS",
};

export default async function EditJourneyPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const journeyId = Number(id);

  if (!Number.isInteger(journeyId) || journeyId < 1) {
    notFound();
  }

  const journey = await getJourneyItemById(journeyId);

  if (!journey) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <AdminPageHeader
        eyebrow="Journey"
        title="Edit Journey"
        description={`Perbarui entri "${journey.title}".`}
      />
      <JourneyForm journey={journey} nextOrder={journey.order} />
    </div>
  );
}
