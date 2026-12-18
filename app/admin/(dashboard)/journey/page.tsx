import type { Metadata } from "next";
import Link from "next/link";
import { Milestone, Pencil, Plus } from "lucide-react";

import { DeleteButton } from "@/components/admin/delete-button";
import { EmptyState } from "@/components/admin/empty-state";
import { primaryButtonClassName } from "@/components/admin/form-field";
import { AdminPageHeader } from "@/components/admin/page-header";
import { TogglePublishedForm } from "@/components/admin/status-badge";
import {
  deleteJourneyAction,
  toggleJourneyPublishedAction,
} from "@/lib/actions/journey";
import { getJourney } from "@/lib/data/journey";

export const instant = false;

export const metadata: Metadata = {
  title: "Journey | Admin CMS",
};

export default async function AdminJourneyPage() {
  const journey = [...(await getJourney())].sort(
    (a, b) => a.order - b.order || a.id - b.id,
  );
  const publishedCount = journey.filter((item) => item.published).length;

  return (
    <div className="space-y-6">
      <AdminPageHeader
        eyebrow="Konten"
        title="Journey"
        description="Kelola timeline pendidikan, pekerjaan, dan perjalanan karier."
        action={
          <Link href="/admin/journey/new" className={primaryButtonClassName}>
            <Plus size={15} />
            Tambah Journey
          </Link>
        }
      />

      {journey.length === 0 ? (
        <EmptyState
          icon={Milestone}
          title="Belum ada entri journey"
          description="Tambahkan entri pertama untuk melengkapi timeline di bagian About."
          actionHref="/admin/journey/new"
          actionLabel="Tambah Journey"
        />
      ) : (
        <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.03)] dark:border-neutral-800 dark:bg-neutral-950">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 px-5 py-3 text-xs text-neutral-500 dark:border-neutral-800 dark:text-neutral-400">
            <span>{journey.length} entri</span>
            <span>
              {publishedCount} published · {journey.length - publishedCount}{" "}
              draft
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-neutral-100 text-left text-sm dark:divide-neutral-900">
              <thead className="bg-neutral-50/80 text-[11px] font-semibold uppercase tracking-wider text-neutral-500 dark:bg-neutral-900/50 dark:text-neutral-400">
                <tr>
                  <th className="px-5 py-3">Tahun</th>
                  <th className="px-4 py-3">Judul</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Urutan</th>
                  <th className="px-5 py-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100 dark:divide-neutral-900">
                {journey.map((item) => (
                  <tr
                    key={item.id}
                    className="transition-colors hover:bg-neutral-50/70 dark:hover:bg-neutral-900/40"
                  >
                    <td className="whitespace-nowrap px-5 py-3.5 text-xs font-medium text-neutral-500 dark:text-neutral-400">
                      {item.year}
                    </td>

                    <td className="px-4 py-3.5">
                      <p className="max-w-md truncate font-medium">
                        {item.title}
                      </p>
                      <p className="mt-0.5 max-w-md truncate text-xs text-neutral-500 dark:text-neutral-400">
                        {item.description}
                      </p>
                    </td>

                    <td className="whitespace-nowrap px-4 py-3.5">
                      <TogglePublishedForm
                        id={item.id}
                        published={item.published}
                        action={toggleJourneyPublishedAction}
                      />
                    </td>

                    <td className="whitespace-nowrap px-4 py-3.5 text-xs text-neutral-500 dark:text-neutral-400">
                      {item.order}
                    </td>

                    <td className="whitespace-nowrap px-5 py-3.5">
                      <div className="flex items-center justify-end gap-1">
                        <Link
                          href={`/admin/journey/${item.id}/edit`}
                          title="Edit"
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-900 dark:hover:text-white"
                        >
                          <Pencil size={14} />
                        </Link>
                        <DeleteButton
                          action={deleteJourneyAction}
                          id={item.id}
                          confirmMessage={`Hapus entri journey "${item.title}"? Tindakan ini tidak dapat dibatalkan.`}
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
