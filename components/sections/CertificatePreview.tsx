"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Container } from "@/components/layout/container";
import { CertificateCard } from "@/components/certificates/CertificateCard";
import { CertificateModal } from "@/components/certificates/CertificateModal";
import { certificates } from "@/data/certificates";
import type { Certificate } from "@/types/certificate";

export function CertificatePreview() {
  const [selectedCertificate, setSelectedCertificate] =
    useState<Certificate | null>(null);

  const previewCertificates = certificates.slice(0, 6);

  return (
    <section className="bg-white py-24 dark:bg-black">
      <Container>
        {/* Section Header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm text-neutral-500 dark:text-neutral-400">
              Achievements
            </p>

            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white sm:text-4xl">
              Certificates.
            </h2>

            <p className="mt-3 max-w-md text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
              A collection of certifications and learning milestones
              throughout my journey.
            </p>
          </div>

          <Link
            href="/certificates"
            className="group flex items-center gap-2 text-sm font-medium text-neutral-900 transition-colors hover:text-neutral-500 dark:text-white dark:hover:text-neutral-400"
          >
            View all certificates
            <ArrowUpRight
              size={20}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </div>

        {/* Certificate Grid */}
        <div className="mt-12 grid grid-cols-2 items-start gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
          {previewCertificates.map((certificate) => (
            <CertificateCard
              key={certificate.id}
              certificate={certificate}
              onClick={setSelectedCertificate}
            />
          ))}
        </div>
      </Container>

      {/* Certificate Modal */}
      <CertificateModal
        certificate={selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
      />
    </section>
  );
}
