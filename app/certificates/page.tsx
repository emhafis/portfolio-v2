
"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import Navbar from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/layout/container";
import { CertificateCard } from "@/components/certificates/CertificateCard";
import { CertificateModal } from "@/components/certificates/CertificateModal";
import { certificates } from "@/data/certificates";
import type { Certificate } from "@/types/certificate";

export default function CertificatesPage() {
  const [selectedCertificate, setSelectedCertificate] =
    useState<Certificate | null>(null);

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-white py-20 transition-colors duration-300 dark:bg-black">
        <Container>
          {/* Back Navigation */}
          <Link
            href="/"
            className="group mb-10 inline-flex items-center gap-2 text-sm text-neutral-500 transition-colors hover:text-neutral-900 dark:hover:text-white"
          >
            <ArrowLeft
              size={16}
              className="transition-transform duration-300 group-hover:-translate-x-1"
            />
            Back to Home
          </Link>

          {/* Page Header */}
          <div className="max-w-2xl">
            <p className="text-sm text-neutral-500 dark:text-neutral-400">
              Achievements
            </p>

            <h1 className="mt-2 text-4xl font-semibold tracking-tight text-neutral-900 dark:text-white sm:text-5xl">
              Certificates.
            </h1>

            <p className="mt-4 text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
              A collection of certifications, achievements, and
              learning experiences throughout my journey.
            </p>
          </div>

          {/* Certificate Grid */}
          <div className="mt-14 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
            {certificates.map((certificate) => (
              <CertificateCard
                key={certificate.id}
                certificate={certificate}
                onClick={setSelectedCertificate}
              />
            ))}
          </div>

          {/* Empty State */}
          {certificates.length === 0 && (
            <div className="mt-14 rounded-2xl border border-dashed border-neutral-300 py-20 text-center dark:border-neutral-800">
              <p className="text-sm text-neutral-500 dark:text-neutral-400">
                No certificates available yet.
              </p>
            </div>
          )}
        </Container>
      </main>

      <Footer />

      {/* Certificate Modal */}
      <CertificateModal
        certificate={selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
      />
    </>
  );
}
