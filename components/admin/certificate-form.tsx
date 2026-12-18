"use client";

import { useActionState } from "react";
import Image from "next/image";
import { FileText } from "lucide-react";

import {
  CheckboxField,
  Field,
  FormAlert,
  fileInputClassName,
  inputClassName,
  textareaClassName,
} from "@/components/admin/form-field";
import { FormFooter, FormSection } from "@/components/admin/form-section";
import { saveCertificateAction } from "@/lib/actions/certificates";
import type { Certificate } from "@/types/certificate";

type CertificateFormProps = {
  certificate?: Certificate;
  nextOrder: number;
};

export function CertificateForm({
  certificate,
  nextOrder,
}: CertificateFormProps) {
  const [state, formAction, isPending] = useActionState(
    saveCertificateAction,
    {},
  );
  const errors = state.fieldErrors ?? {};
  const isEdit = Boolean(certificate);

  return (
    <form action={formAction} encType="multipart/form-data" className="space-y-6">
      {certificate && <input type="hidden" name="id" value={certificate.id} />}

      <FormAlert error={state.error} success={state.success} />

      <FormSection
        title="Informasi Sertifikat"
        description="Judul dan deskripsi yang tampil pada halaman certificates."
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
              defaultValue={certificate?.title ?? ""}
              className={inputClassName}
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
              defaultValue={certificate?.order ?? nextOrder}
              className={inputClassName}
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
              defaultValue={certificate?.description ?? ""}
              className={textareaClassName}
            />
          </Field>
        </div>
      </FormSection>

      <FormSection
        title="File Sertifikat"
        description="Sertifikat dapat berupa gambar atau PDF. Tipe file akan dideteksi otomatis dari file yang disimpan."
      >
        <div className="space-y-6">
          {certificate && (
            <div>
              <p className="mb-2 text-xs font-medium text-neutral-500 dark:text-neutral-400">
                File saat ini
              </p>

              {certificate.type === "image" ? (
                <div className="relative h-36 w-56 overflow-hidden rounded-xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900">
                  <Image
                    src={certificate.image}
                    alt={certificate.title}
                    fill
                    sizes="224px"
                    className="object-contain"
                  />
                </div>
              ) : (
                <a
                  href={certificate.image}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-neutral-200 px-3.5 py-2.5 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-50 dark:border-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-900"
                >
                  <FileText size={16} />
                  Buka PDF saat ini
                </a>
              )}
            </div>
          )}

          <div className="grid gap-5 md:grid-cols-2">
            <Field
              label="Path file sertifikat"
              htmlFor="certificatePath"
              error={errors.certificatePath}
              hint="Path lokal yang diawali /. Wajib jika tidak mengunggah file."
            >
              <input
                id="certificatePath"
                name="certificatePath"
                type="text"
                defaultValue={certificate?.image ?? ""}
                className={inputClassName}
                placeholder="/certificates/sertifikat.pdf"
              />
            </Field>

            <Field
              label="Unggah file baru"
              htmlFor="file"
              hint="JPG, PNG, WEBP, GIF (maks 5MB) atau PDF (maks 10MB)."
            >
              <input
                id="file"
                name="file"
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif,application/pdf"
                className={fileInputClassName}
              />
            </Field>
          </div>
        </div>
      </FormSection>

      <FormSection
        title="Publikasi"
        description="Status tampil sertifikat di halaman publik."
      >
        <CheckboxField
          id="published"
          name="published"
          label="Published"
          hint="Jika aktif, sertifikat ditampilkan di halaman certificates."
          defaultChecked={certificate?.published ?? true}
        />
      </FormSection>

      <FormFooter
        cancelHref="/admin/certificates"
        isPending={isPending}
        submitLabel={isEdit ? "Simpan Perubahan" : "Tambah Sertifikat"}
      />
    </form>
  );
}
