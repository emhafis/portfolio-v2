import type { Metadata } from "next";

import { CertificateForm } from "@/components/admin/certificate-form";
import { AdminPageHeader } from "@/components/admin/page-header";
import { getCertificates } from "@/lib/data/certificates";

export const instant = false;

export const metadata: Metadata = {
  title: "Tambah Sertifikat | Admin CMS",
};

export default async function NewCertificatePage() {
  const certificates = await getCertificates();
  const nextOrder =
    certificates.reduce(
      (max, certificate) => Math.max(max, certificate.order),
      0,
    ) + 1;

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <AdminPageHeader
        eyebrow="Certificates"
        title="Tambah Sertifikat"
        description="Unggah gambar atau PDF sertifikat beserta detailnya."
      />
      <CertificateForm nextOrder={nextOrder} />
    </div>
  );
}
