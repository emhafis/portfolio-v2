import type { Metadata } from "next";
import Link from "next/link";
import {
  Award,
  ExternalLink,
  FileText,
  ImageIcon,
  Pencil,
  Plus,
} from "lucide-react";

import { DeleteButton } from "@/components/admin/delete-button";
import { EmptyState } from "@/components/admin/empty-state";
import { primaryButtonClassName } from "@/components/admin/form-field";
import { AdminPageHeader } from "@/components/admin/page-header";
import { TogglePublishedForm } from "@/components/admin/status-badge";
import {
  deleteCertificateAction,
  toggleCertificatePublishedAction,
} from "@/lib/actions/certificates";
import { getCertificates } from "@/lib/data/certificates";

export const instant = false;

export const metadata: Metadata = {
  title: "Certificates | Admin CMS",
};

export default async function AdminCertificatesPage() {
  const certificates = [...(await getCertificates())].sort(
    (a, b) => a.order - b.order || a.id - b.id,
  );
  const publishedCount = certificates.filter(
    (certificate) => certificate.published,
  ).length;

  return (
    <div className="space-y-6">
      <AdminPageHeader
        eyebrow="Konten"
        title="Certificates"
        description="Kelola sertifikat berupa gambar atau PDF yang tampil di portfolio."
        action={
          <Link
            href="/admin/certificates/new"
            className={primaryButtonClassName}
          >
            <Plus size={15} />
            Tambah Sertifikat
          </Link>
        }
      />

      {certificates.length === 0 ? (
        <EmptyState
          icon={Award}
          title="Belum ada sertifikat"
          description="Tambahkan sertifikat pertama untuk mulai melengkapi portfolio."
          actionHref="/admin/certificates/new"
          actionLabel="Tambah Sertifikat"
        />
      ) : (
        <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.03)] dark:border-neutral-800 dark:bg-neutral-950">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 px-5 py-3 text-xs text-neutral-500 dark:border-neutral-800 dark:text-neutral-400">
            <span>{certificates.length} sertifikat</span>
            <span>
              {publishedCount} published ·{" "}
              {certificates.length - publishedCount} draft
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-neutral-100 text-left text-sm dark:divide-neutral-900">
              <thead className="bg-neutral-50/80 text-[11px] font-semibold uppercase tracking-wider text-neutral-500 dark:bg-neutral-900/50 dark:text-neutral-400">
                <tr>
                  <th className="px-5 py-3">Sertifikat</th>
                  <th className="px-4 py-3">Tipe</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Urutan</th>
                  <th className="px-5 py-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100 dark:divide-neutral-900">
                {certificates.map((certificate) => {
                  const Icon =
                    certificate.type === "pdf" ? FileText : ImageIcon;

                  return (
                    <tr
                      key={certificate.id}
                      className="transition-colors hover:bg-neutral-50/70 dark:hover:bg-neutral-900/40"
                    >
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-neutral-200 bg-neutral-50 text-neutral-500 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400">
                            <Icon size={17} />
                          </span>
                          <div className="min-w-0 max-w-sm">
                            <p className="truncate font-medium">
                              {certificate.title}
                            </p>
                            <p className="mt-0.5 truncate text-xs text-neutral-500 dark:text-neutral-400">
                              {certificate.description}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="whitespace-nowrap px-4 py-3.5">
                        <span className="rounded-md bg-neutral-100 px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-neutral-600 dark:bg-neutral-900 dark:text-neutral-300">
                          {certificate.type}
                        </span>
                      </td>

                      <td className="whitespace-nowrap px-4 py-3.5">
                        <TogglePublishedForm
                          id={certificate.id}
                          published={certificate.published}
                          action={toggleCertificatePublishedAction}
                        />
                      </td>

                      <td className="whitespace-nowrap px-4 py-3.5 text-xs text-neutral-500 dark:text-neutral-400">
                        {certificate.order}
                      </td>

                      <td className="whitespace-nowrap px-5 py-3.5">
                        <div className="flex items-center justify-end gap-1">
                          {certificate.published && (
                            <Link
                              href="/certificates"
                              target="_blank"
                              rel="noopener noreferrer"
                              title="Lihat di website"
                              className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-900 dark:hover:text-white"
                            >
                              <ExternalLink size={14} />
                            </Link>
                          )}
                          <Link
                            href={`/admin/certificates/${certificate.id}/edit`}
                            title="Edit"
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-900 dark:hover:text-white"
                          >
                            <Pencil size={14} />
                          </Link>
                          <DeleteButton
                            action={deleteCertificateAction}
                            id={certificate.id}
                            confirmMessage={`Hapus sertifikat "${certificate.title}"? Tindakan ini tidak dapat dibatalkan.`}
                          />
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
