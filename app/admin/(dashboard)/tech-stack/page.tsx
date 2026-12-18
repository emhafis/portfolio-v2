import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Cpu, Pencil, Plus } from "lucide-react";

import { DeleteButton } from "@/components/admin/delete-button";
import { EmptyState } from "@/components/admin/empty-state";
import { primaryButtonClassName } from "@/components/admin/form-field";
import { AdminPageHeader } from "@/components/admin/page-header";
import { deleteTechStackAction } from "@/lib/actions/tech-stack";
import { getTechStack } from "@/lib/data/tech-stack";

export const instant = false;

export const metadata: Metadata = {
  title: "Tech Stack | Admin CMS",
};

export default async function AdminTechStackPage() {
  const techStack = [...(await getTechStack())].sort(
    (a, b) => a.order - b.order || a.name.localeCompare(b.name),
  );

  return (
    <div className="space-y-6">
      <AdminPageHeader
        eyebrow="Konten"
        title="Tech Stack"
        description="Kelola teknologi dan tools yang ditampilkan pada daftar kemampuan."
        action={
          <Link href="/admin/tech-stack/new" className={primaryButtonClassName}>
            <Plus size={15} />
            Tambah Teknologi
          </Link>
        }
      />

      {techStack.length === 0 ? (
        <EmptyState
          icon={Cpu}
          title="Belum ada teknologi"
          description="Tambahkan teknologi pertama untuk mulai mengisi daftar tech stack."
          actionHref="/admin/tech-stack/new"
          actionLabel="Tambah Teknologi"
        />
      ) : (
        <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.03)] dark:border-neutral-800 dark:bg-neutral-950">
          <div className="border-b border-neutral-200 px-5 py-3 text-xs text-neutral-500 dark:border-neutral-800 dark:text-neutral-400">
            {techStack.length} teknologi terdaftar
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-neutral-100 text-left text-sm dark:divide-neutral-900">
              <thead className="bg-neutral-50/80 text-[11px] font-semibold uppercase tracking-wider text-neutral-500 dark:bg-neutral-900/50 dark:text-neutral-400">
                <tr>
                  <th className="px-5 py-3">Teknologi</th>
                  <th className="px-4 py-3">Slug</th>
                  <th className="px-4 py-3">Urutan</th>
                  <th className="px-5 py-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100 dark:divide-neutral-900">
                {techStack.map((tech) => (
                  <tr
                    key={tech.slug}
                    className="transition-colors hover:bg-neutral-50/70 dark:hover:bg-neutral-900/40"
                  >
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-neutral-200 bg-white p-2 dark:border-neutral-800 dark:bg-neutral-900">
                          <Image
                            src={tech.icon}
                            alt=""
                            width={24}
                            height={24}
                            unoptimized
                            className="h-6 w-6 object-contain"
                          />
                        </span>
                        <p className="font-medium">{tech.name}</p>
                      </div>
                    </td>

                    <td className="whitespace-nowrap px-4 py-3.5 font-mono text-xs text-neutral-500 dark:text-neutral-400">
                      {tech.slug}
                    </td>

                    <td className="whitespace-nowrap px-4 py-3.5 text-xs text-neutral-500 dark:text-neutral-400">
                      {tech.order}
                    </td>

                    <td className="whitespace-nowrap px-5 py-3.5">
                      <div className="flex items-center justify-end gap-1">
                        <Link
                          href={`/admin/tech-stack/${encodeURIComponent(
                            tech.slug,
                          )}/edit`}
                          title="Edit"
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-900 dark:hover:text-white"
                        >
                          <Pencil size={14} />
                        </Link>
                        <DeleteButton
                          action={deleteTechStackAction}
                          id={tech.slug}
                          fieldName="slug"
                          confirmMessage={`Hapus teknologi "${tech.name}"? Tindakan ini tidak dapat dibatalkan.`}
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
