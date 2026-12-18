"use client";

import { useActionState } from "react";
import Image from "next/image";

import {
  Field,
  FormAlert,
  fileInputClassName,
  inputClassName,
} from "@/components/admin/form-field";
import { FormFooter, FormSection } from "@/components/admin/form-section";
import { saveTechStackAction } from "@/lib/actions/tech-stack";
import type { TechStack } from "@/types/tech-stack";

type TechStackFormProps = {
  tech?: TechStack;
  nextOrder: number;
};

export function TechStackForm({ tech, nextOrder }: TechStackFormProps) {
  const [state, formAction, isPending] = useActionState(saveTechStackAction, {});
  const errors = state.fieldErrors ?? {};
  const isEdit = Boolean(tech);

  return (
    <form action={formAction} encType="multipart/form-data" className="space-y-6">
      {tech && (
        <input type="hidden" name="originalSlug" value={tech.slug} />
      )}

      <FormAlert error={state.error} success={state.success} />

      <FormSection
        title="Informasi Teknologi"
        description="Item ini tampil pada daftar tech stack di halaman portfolio."
      >
        <div className="grid gap-5 md:grid-cols-2">
          <Field
            label="Nama teknologi"
            htmlFor="name"
            required
            error={errors.name}
          >
            <input
              id="name"
              name="name"
              type="text"
              required
              maxLength={80}
              defaultValue={tech?.name ?? ""}
              className={inputClassName}
              placeholder="Next.js"
            />
          </Field>

          <Field
            label="Slug"
            htmlFor="slug"
            error={errors.slug}
            hint="Kosongkan untuk dibuat otomatis dari nama."
          >
            <input
              id="slug"
              name="slug"
              type="text"
              maxLength={100}
              defaultValue={tech?.slug ?? ""}
              className={inputClassName}
              placeholder="nextjs"
            />
          </Field>

          <Field
            label="Urutan"
            htmlFor="order"
            required
            error={errors.order}
          >
            <input
              id="order"
              name="order"
              type="number"
              min={1}
              max={9999}
              required
              defaultValue={tech?.order ?? nextOrder}
              className={inputClassName}
            />
          </Field>
        </div>
      </FormSection>

      <FormSection
        title="Ikon Teknologi"
        description="Gunakan path ikon SVG yang sudah ada di public/tech-stack, atau unggah gambar baru."
      >
        <div className="space-y-6">
          {tech?.icon && (
            <div>
              <p className="mb-2 text-xs font-medium text-neutral-500 dark:text-neutral-400">
                Ikon saat ini
              </p>
              <div className="flex h-20 w-20 items-center justify-center rounded-xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900">
                <Image
                  src={tech.icon}
                  alt={tech.name}
                  width={48}
                  height={48}
                  unoptimized
                  className="h-12 w-12 object-contain"
                />
              </div>
            </div>
          )}

          <div className="grid gap-5 md:grid-cols-2">
            <Field
              label="Path ikon"
              htmlFor="iconPath"
              error={errors.iconPath}
              hint="Contoh: /tech-stack/nextjs.svg. Wajib jika tidak mengunggah file."
            >
              <input
                id="iconPath"
                name="iconPath"
                type="text"
                defaultValue={tech?.icon ?? ""}
                className={inputClassName}
                placeholder="/tech-stack/nextjs.svg"
              />
            </Field>

            <Field
              label="Unggah ikon baru"
              htmlFor="icon"
              hint="JPG, PNG, WEBP, atau GIF. Maksimal 5MB. Disarankan gambar transparan."
            >
              <input
                id="icon"
                name="icon"
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                className={fileInputClassName}
              />
            </Field>
          </div>
        </div>
      </FormSection>

      <FormFooter
        cancelHref="/admin/tech-stack"
        isPending={isPending}
        submitLabel={isEdit ? "Simpan Perubahan" : "Tambah Teknologi"}
      />
    </form>
  );
}
