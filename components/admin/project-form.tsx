"use client";

import { useActionState } from "react";
import Image from "next/image";

import {
  CheckboxField,
  Field,
  FormAlert,
  fileInputClassName,
  inputClassName,
  textareaClassName,
} from "@/components/admin/form-field";
import { FormFooter, FormSection } from "@/components/admin/form-section";
import { saveProjectAction } from "@/lib/actions/projects";
import type { Project } from "@/types/project";

type ProjectFormProps = {
  project?: Project;
  nextOrder: number;
};

export function ProjectForm({ project, nextOrder }: ProjectFormProps) {
  const [state, formAction, isPending] = useActionState(saveProjectAction, {});
  const errors = state.fieldErrors ?? {};
  const isEdit = Boolean(project);

  return (
    <form action={formAction} encType="multipart/form-data" className="space-y-6">
      {project && <input type="hidden" name="id" value={project.id} />}

      <FormAlert error={state.error} success={state.success} />

      <FormSection
        title="Informasi Project"
        description="Detail utama yang tampil di daftar dan halaman project."
      >
        <div className="grid gap-5 md:grid-cols-2">
          <Field
            label="Judul"
            htmlFor="title"
            required
            error={errors.title}
          >
            <input
              id="title"
              name="title"
              type="text"
              required
              maxLength={160}
              defaultValue={project?.title ?? ""}
              className={inputClassName}
            />
          </Field>

          <Field
            label="Slug"
            htmlFor="slug"
            error={errors.slug}
            hint="Kosongkan untuk dibuat otomatis dari judul."
          >
            <input
              id="slug"
              name="slug"
              type="text"
              maxLength={100}
              defaultValue={project?.slug ?? ""}
              className={inputClassName}
              placeholder="nama-project"
            />
          </Field>

          <Field
            label="Kategori"
            htmlFor="category"
            required
            error={errors.category}
          >
            <input
              id="category"
              name="category"
              type="text"
              required
              maxLength={120}
              defaultValue={project?.category ?? ""}
              className={inputClassName}
              placeholder="Web Application"
            />
          </Field>

          <Field label="Tahun" htmlFor="year" error={errors.year}>
            <input
              id="year"
              name="year"
              type="text"
              maxLength={60}
              defaultValue={project?.year ?? ""}
              className={inputClassName}
              placeholder="2025 - Present"
            />
          </Field>

          <Field
            label="Deskripsi"
            htmlFor="description"
            required
            error={errors.description}
            className="md:col-span-2"
          >
            <textarea
              id="description"
              name="description"
              required
              maxLength={2000}
              defaultValue={project?.description ?? ""}
              className={textareaClassName}
            />
          </Field>

          <Field label="Demo URL" htmlFor="demo" error={errors.demo}>
            <input
              id="demo"
              name="demo"
              type="url"
              defaultValue={project?.demo ?? ""}
              className={inputClassName}
              placeholder="https://..."
            />
          </Field>

          <Field label="GitHub URL" htmlFor="github" error={errors.github}>
            <input
              id="github"
              name="github"
              type="url"
              defaultValue={project?.github ?? ""}
              className={inputClassName}
              placeholder="https://github.com/..."
            />
          </Field>
        </div>
      </FormSection>

      <FormSection
        title="Teknologi & Pembelajaran"
        description="Setiap baris menjadi satu item pada halaman project."
      >
        <div className="grid gap-5 md:grid-cols-2">
          <Field
            label="Teknologi"
            htmlFor="tech"
            error={errors.tech}
            hint="Contoh: Next.js, Supabase, Tailwind CSS."
          >
            <textarea
              id="tech"
              name="tech"
              defaultValue={project?.tech.join("\n") ?? ""}
              className={textareaClassName}
              placeholder={"Next.js\nTypeScript\nTailwind CSS"}
            />
          </Field>

          <Field
            label="Yang dipelajari"
            htmlFor="learned"
            error={errors.learned}
            hint="Satu poin pembelajaran per baris."
          >
            <textarea
              id="learned"
              name="learned"
              defaultValue={project?.learned.join("\n") ?? ""}
              className={textareaClassName}
              placeholder={"Frontend Architecture\nAPI Integration"}
            />
          </Field>
        </div>
      </FormSection>

      <FormSection
        title="Media Project"
        description="Gunakan path lokal yang sudah ada di folder public, atau unggah file baru."
      >
        <div className="space-y-6">
          {project?.thumbnail && (
            <div>
              <p className="mb-2 text-xs font-medium text-neutral-500 dark:text-neutral-400">
                Thumbnail saat ini
              </p>
              <div className="relative h-28 w-44 overflow-hidden rounded-xl border border-neutral-200 bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900">
                <Image
                  src={project.thumbnail}
                  alt={project.title}
                  fill
                  sizes="176px"
                  className="object-cover"
                />
              </div>
            </div>
          )}

          <div className="grid gap-5 md:grid-cols-2">
            <Field
              label="Path thumbnail"
              htmlFor="thumbnailPath"
              error={errors.thumbnailPath}
              hint="Path lokal yang diawali /. Wajib jika tidak mengunggah file."
            >
              <input
                id="thumbnailPath"
                name="thumbnailPath"
                type="text"
                defaultValue={project?.thumbnail ?? ""}
                className={inputClassName}
                placeholder="/projects/thumbnail.jpg"
              />
            </Field>

            <Field
              label="Unggah thumbnail baru"
              htmlFor="thumbnail"
              hint="JPG, PNG, WEBP, atau GIF. Maksimal 5MB."
            >
              <input
                id="thumbnail"
                name="thumbnail"
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                className={fileInputClassName}
              />
            </Field>
          </div>

          {project && project.images.length > 0 && (
            <div>
              <p className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                Galeri saat ini
              </p>
              <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                Centang gambar yang ingin dihapus dari galeri.
              </p>

              <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                {project.images.map((image) => (
                  <label
                    key={image}
                    className="group overflow-hidden rounded-lg border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900"
                  >
                    <span className="relative block aspect-[4/3] bg-neutral-100 dark:bg-neutral-900">
                      <Image
                        src={image}
                        alt="Galeri project"
                        fill
                        sizes="200px"
                        className="object-cover"
                      />
                    </span>
                    <span className="flex items-center gap-2 px-2.5 py-2 text-[11px] text-neutral-600 dark:text-neutral-400">
                      <input
                        type="checkbox"
                        name="removeImages"
                        value={image}
                        className="h-3.5 w-3.5 accent-red-600"
                      />
                      Hapus
                    </span>
                  </label>
                ))}
              </div>
            </div>
          )}

          <div className="grid gap-5 md:grid-cols-2">
            <Field
              label="Tambah path galeri"
              htmlFor="galleryPaths"
              error={errors.galleryPaths}
              hint="Opsional. Satu path lokal per baris."
            >
              <textarea
                id="galleryPaths"
                name="galleryPaths"
                className={textareaClassName}
                placeholder={"/projects/gallery-1.jpg\n/projects/gallery-2.jpg"}
              />
            </Field>

            <Field
              label="Unggah gambar galeri"
              htmlFor="images"
              hint="Opsional. Bisa pilih beberapa file sekaligus. Maksimal 5MB per gambar."
            >
              <input
                id="images"
                name="images"
                type="file"
                multiple
                accept="image/jpeg,image/png,image/webp,image/gif"
                className={fileInputClassName}
              />
            </Field>
          </div>
        </div>
      </FormSection>

      <FormSection
        title="Publikasi & Urutan"
        description="Atur status tampil dan prioritas urutan project."
      >
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Urutan" htmlFor="order" required error={errors.order}>
            <input
              id="order"
              name="order"
              type="number"
              min={1}
              max={9999}
              required
              defaultValue={project?.order ?? nextOrder}
              className={inputClassName}
            />
          </Field>

          <div className="space-y-3">
            <CheckboxField
              id="published"
              name="published"
              label="Published"
              hint="Jika aktif, project ditampilkan di halaman publik."
              defaultChecked={project?.published ?? true}
            />
            <CheckboxField
              id="featured"
              name="featured"
              label="Featured"
              hint="Tampilkan sebagai project unggulan di halaman utama."
              defaultChecked={project?.featured ?? false}
            />
          </div>
        </div>
      </FormSection>

      <FormFooter
        cancelHref="/admin/projects"
        isPending={isPending}
        submitLabel={isEdit ? "Simpan Perubahan" : "Tambah Project"}
      />
    </form>
  );
}
