import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  ExternalLink,
  Pencil,
  Plus,
} from "lucide-react";

import { DeleteButton } from "@/components/admin/delete-button";
import { EmptyState } from "@/components/admin/empty-state";
import { primaryButtonClassName } from "@/components/admin/form-field";
import { AdminPageHeader } from "@/components/admin/page-header";
import { TogglePublishedForm } from "@/components/admin/status-badge";
import {
  deleteActivityAction,
  toggleActivityPublishedAction,
} from "@/lib/actions/activities";
import { getActivities } from "@/lib/data/activities";

export const instant = false;

export const metadata: Metadata = {
  title: "Activities | Admin CMS",
};

export default async function AdminActivitiesPage() {
  const activities = [...(await getActivities())].sort(
    (a, b) => a.order - b.order || a.id - b.id,
  );
  const publishedCount = activities.filter(
    (activity) => activity.published,
  ).length;

  return (
    <div className="space-y-6">
      <AdminPageHeader
        eyebrow="Konten"
        title="Activities"
        description="Kelola pengalaman organisasi, kegiatan, dan media pendukungnya."
        action={
          <Link href="/admin/activities/new" className={primaryButtonClassName}>
            <Plus size={15} />
            Tambah Aktivitas
          </Link>
        }
      />

      {activities.length === 0 ? (
        <EmptyState
          icon={Activity}
          title="Belum ada aktivitas"
          description="Tambahkan aktivitas pertama untuk mulai melengkapi portfolio."
          actionHref="/admin/activities/new"
          actionLabel="Tambah Aktivitas"
        />
      ) : (
        <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.03)] dark:border-neutral-800 dark:bg-neutral-950">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 px-5 py-3 text-xs text-neutral-500 dark:border-neutral-800 dark:text-neutral-400">
            <span>{activities.length} aktivitas</span>
            <span>
              {publishedCount} published · {activities.length - publishedCount}{" "}
              draft
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-neutral-100 text-left text-sm dark:divide-neutral-900">
              <thead className="bg-neutral-50/80 text-[11px] font-semibold uppercase tracking-wider text-neutral-500 dark:bg-neutral-900/50 dark:text-neutral-400">
                <tr>
                  <th className="px-5 py-3">Aktivitas</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Urutan</th>
                  <th className="px-5 py-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100 dark:divide-neutral-900">
                {activities.map((activity) => (
                  <tr
                    key={activity.id}
                    className="transition-colors hover:bg-neutral-50/70 dark:hover:bg-neutral-900/40"
                  >
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="relative h-12 w-16 shrink-0 overflow-hidden rounded-lg border border-neutral-200 bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900">
                          <Image
                            src={activity.thumbnail}
                            alt={activity.title}
                            fill
                            sizes="64px"
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0 max-w-sm">
                          <p className="truncate font-medium">
                            {activity.title}
                          </p>
                          <p className="mt-0.5 truncate text-xs text-neutral-500 dark:text-neutral-400">
                            {activity.organization}
                            {activity.year ? ` · ${activity.year}` : ""}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="whitespace-nowrap px-4 py-3.5">
                      <TogglePublishedForm
                        id={activity.id}
                        published={activity.published}
                        action={toggleActivityPublishedAction}
                      />
                    </td>

                    <td className="whitespace-nowrap px-4 py-3.5 text-xs text-neutral-500 dark:text-neutral-400">
                      {activity.order}
                    </td>

                    <td className="whitespace-nowrap px-5 py-3.5">
                      <div className="flex items-center justify-end gap-1">
                        {activity.published && (
                          <Link
                            href={`/activities/${activity.slug}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            title="Lihat di website"
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-900 dark:hover:text-white"
                          >
                            <ExternalLink size={14} />
                          </Link>
                        )}
                        <Link
                          href={`/admin/activities/${activity.id}/edit`}
                          title="Edit"
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-900 dark:hover:text-white"
                        >
                          <Pencil size={14} />
                        </Link>
                        <DeleteButton
                          action={deleteActivityAction}
                          id={activity.id}
                          confirmMessage={`Hapus aktivitas "${activity.title}"? Tindakan ini tidak dapat dibatalkan.`}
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
