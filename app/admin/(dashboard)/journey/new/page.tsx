import type { Metadata } from "next";

import { AdminPageHeader } from "@/components/admin/page-header";
import { JourneyForm } from "@/components/admin/journey-form";
import { getJourney } from "@/lib/data/journey";

export const instant = false;

export const metadata: Metadata = {
  title: "Tambah Journey | Admin CMS",
};

export default async function NewJourneyPage() {
  const journey = await getJourney();
  const nextOrder =
    journey.reduce((max, item) => Math.max(max, item.order), 0) + 1;

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <AdminPageHeader
        eyebrow="Journey"
        title="Tambah Journey"
        description="Tambahkan entri baru ke timeline perjalanan."
      />
      <JourneyForm nextOrder={nextOrder} />
    </div>
  );
}
