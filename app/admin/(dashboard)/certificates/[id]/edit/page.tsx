import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CertificateForm } from "@/components/admin/certificate-form";
import { AdminPageHeader } from "@/components/admin/page-header";
import { getCertificateById } from "@/lib/data/certificates";

export const instant = false;

export const metadata: Metadata = {
  title: "Edit Sertifikat | Admin CMS",
};

export default async function EditCertificatePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const certificateId = Number(id);

  if (!Number.isInteger(certificateId) || certificateId < 1) {
    notFound();
  }

  const certificate = await getCertificateById(certificateId);

  if (!certificate) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <AdminPageHeader
        eyebrow="Certificates"
        title="Edit Sertifikat"
        description={`Perbarui sertifikat "${certificate.title}".`}
      />
      <CertificateForm
        certificate={certificate}
        nextOrder={certificate.order}
      />
    </div>
  );
}
