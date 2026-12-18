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
import { saveActivityAction } from "@/lib/actions/activities";
import type { Activity } from "@/types/activity";

type ActivityFormProps = {
  activity?: Activity;
  nextOrder: number;
};

export function ActivityForm({ activity, nextOrder }: ActivityFormProps) {
  const [state, formAction, isPending] = useActionState(
    saveActivityAction,
    {},
  );
  const errors = state.fieldErrors ?? {};
  const isEdit = Boolean(activity);

  return (
    <form action={formAction} encType="multipart/form-data" className="space-y-6">
      {activity && <input type="hidden" name="id" value={activity.id} />}

      <FormAlert error={state.error} success={state.success} />

      <FormSection
        title="Informasi Aktivitas"
        description="Detail aktivitas yang tampil di halaman activities."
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
              defaultValue={activity?.title ?? ""}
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
              defaultValue={activity?.slug ?? ""}
              className={inputClassName}
              placeholder="nama-aktivitas"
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
              defaultValue={activity?.category ?? ""}
              className={inputClassName}
              placeholder="Community Organization"
            />
          </Field>

          <Field
            label="Organisasi"
            htmlFor="organization"
            required
            error={errors.organization}
          >
            <input
              id="organization"
              name="organization"
              type="text"
              required
              maxLength={160}
              defaultValue={activity?.organization ?? ""}
              className={inputClassName}
            />
          </Field>

          <Field label="Tahun" htmlFor="year" error={errors.year}>
            <input
              id="year"
              name="year"
              type="text"
              maxLength={60}
              defaultValue={activity?.year ?? ""}
              className={inputClassName}
              placeholder="2024 - 2025"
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
              defaultValue={activity?.description ?? ""}
              className={textareaClassName}
            />
          </Field>
        </div>
      </FormSection>

      <FormSection
        title="Media Aktivitas"
        description="Gunakan path lokal yang sudah ada di folder public, atau unggah file baru."
      >
        <div className="space-y-6">
          {activity?.thumbnail && (
            <div>
              <p className="mb-2 text-xs font-medium text-neutral-500 dark:text-neutral-400">
                Thumbnail saat ini
              </p>
              <div className="relative h-28 w-44 overflow-hidden rounded-xl border border-neutral-200 bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900">
                <Image
                  src={activity.thumbnail}
                  alt={activity.title}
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
                defaultValue={activity?.thumbnail ?? ""}
                className={inputClassName}
                placeholder="/activities/thumbnail.jpg"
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

          {activity && activity.images.length > 0 && (
            <div>
              <p className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                Galeri saat ini
              </p>
              <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                Centang gambar yang ingin dihapus dari galeri.
              </p>

              <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                {activity.images.map((image) => (
                  <label
                    key={image}
                    className="group overflow-hidden rounded-lg border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900"
                  >
                    <span className="relative block aspect-[4/3] bg-neutral-100 dark:bg-neutral-900">
                      <Image
                        src={image}
                        alt="Galeri aktivitas"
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
                placeholder={"/activities/gallery-1.jpg\n/activities/gallery-2.jpg"}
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
        description="Atur status tampil dan prioritas urutan aktivitas."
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
              defaultValue={activity?.order ?? nextOrder}
              className={inputClassName}
            />
          </Field>

          <CheckboxField
            id="published"
            name="published"
            label="Published"
            hint="Jika aktif, aktivitas ditampilkan di halaman publik."
            defaultChecked={activity?.published ?? true}
          />
        </div>
      </FormSection>

      <FormFooter
        cancelHref="/admin/activities"
        isPending={isPending}
        submitLabel={isEdit ? "Simpan Perubahan" : "Tambah Aktivitas"}
      />
    </form>
  );
}
