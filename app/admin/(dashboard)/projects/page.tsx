import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ExternalLink,
  FolderKanban,
  Pencil,
  Plus,
} from "lucide-react";

import { DeleteButton } from "@/components/admin/delete-button";
import { EmptyState } from "@/components/admin/empty-state";
import { primaryButtonClassName } from "@/components/admin/form-field";
import { AdminPageHeader } from "@/components/admin/page-header";
import { TogglePublishedForm } from "@/components/admin/status-badge";
import {
  deleteProjectAction,
  toggleProjectPublishedAction,
} from "@/lib/actions/projects";
import { getProjects } from "@/lib/data/projects";

export const instant = false;

export const metadata: Metadata = {
  title: "Projects | Admin CMS",
};

export default async function AdminProjectsPage() {
  const projects = [...(await getProjects())].sort(
    (a, b) => a.order - b.order || a.id - b.id,
  );
  const publishedCount = projects.filter((project) => project.published).length;

  return (
    <div className="space-y-6">
      <AdminPageHeader
        eyebrow="Konten"
        title="Projects"
        description="Kelola daftar project, media, teknologi, dan status publikasinya."
        action={
          <Link href="/admin/projects/new" className={primaryButtonClassName}>
            <Plus size={15} />
            Tambah Project
          </Link>
        }
      />

      {projects.length === 0 ? (
        <EmptyState
          icon={FolderKanban}
          title="Belum ada project"
          description="Tambahkan project pertama untuk mulai menampilkan karya di portfolio."
          actionHref="/admin/projects/new"
          actionLabel="Tambah Project"
        />
      ) : (
        <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.03)] dark:border-neutral-800 dark:bg-neutral-950">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 px-5 py-3 text-xs text-neutral-500 dark:border-neutral-800 dark:text-neutral-400">
            <span>{projects.length} project</span>
            <span>
              {publishedCount} published · {projects.length - publishedCount}{" "}
              draft
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-neutral-100 text-left text-sm dark:divide-neutral-900">
              <thead className="bg-neutral-50/80 text-[11px] font-semibold uppercase tracking-wider text-neutral-500 dark:bg-neutral-900/50 dark:text-neutral-400">
                <tr>
                  <th className="px-5 py-3">Project</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Featured</th>
                  <th className="px-4 py-3">Urutan</th>
                  <th className="px-5 py-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100 dark:divide-neutral-900">
                {projects.map((project) => (
                  <tr
                    key={project.id}
                    className="transition-colors hover:bg-neutral-50/70 dark:hover:bg-neutral-900/40"
                  >
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="relative h-12 w-16 shrink-0 overflow-hidden rounded-lg border border-neutral-200 bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900">
                          <Image
                            src={project.thumbnail}
                            alt={project.title}
                            fill
                            sizes="64px"
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0 max-w-xs">
                          <p className="truncate font-medium">
                            {project.title}
                          </p>
                          <p className="mt-0.5 truncate text-xs text-neutral-500 dark:text-neutral-400">
                            {project.category}
                            {project.year ? ` · ${project.year}` : ""}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="whitespace-nowrap px-4 py-3.5">
                      <TogglePublishedForm
                        id={project.id}
                        published={project.published}
                        action={toggleProjectPublishedAction}
                      />
                    </td>

                    <td className="whitespace-nowrap px-4 py-3.5">
                      {project.featured ? (
                        <span className="rounded-full bg-neutral-900 px-2.5 py-1 text-[10px] font-semibold text-white dark:bg-white dark:text-neutral-900">
                          Featured
                        </span>
                      ) : (
                        <span className="text-xs text-neutral-400">—</span>
                      )}
                    </td>

                    <td className="whitespace-nowrap px-4 py-3.5 text-xs text-neutral-500 dark:text-neutral-400">
                      {project.order}
                    </td>

                    <td className="whitespace-nowrap px-5 py-3.5">
                      <div className="flex items-center justify-end gap-1">
                        {project.published && (
                          <Link
                            href={`/projects/${project.slug}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            title="Lihat di website"
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-900 dark:hover:text-white"
                          >
                            <ExternalLink size={14} />
                          </Link>
                        )}
                        <Link
                          href={`/admin/projects/${project.id}/edit`}
                          title="Edit"
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-900 dark:hover:text-white"
                        >
                          <Pencil size={14} />
                        </Link>
                        <DeleteButton
                          action={deleteProjectAction}
                          id={project.id}
                          confirmMessage={`Hapus project "${project.title}"? Tindakan ini tidak dapat dibatalkan.`}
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
