"use client";

import { useActionState } from "react";

import {
  CheckboxField,
  Field,
  FormAlert,
  inputClassName,
  textareaClassName,
} from "@/components/admin/form-field";
import { FormFooter, FormSection } from "@/components/admin/form-section";
import { saveJourneyAction } from "@/lib/actions/journey";
import type { Journey } from "@/types/journey";

type JourneyFormProps = {
  journey?: Journey;
  nextOrder: number;
};

export function JourneyForm({ journey, nextOrder }: JourneyFormProps) {
  const [state, formAction, isPending] = useActionState(saveJourneyAction, {});
  const errors = state.fieldErrors ?? {};
  const isEdit = Boolean(journey);

  return (
    <form action={formAction} className="space-y-6">
      {journey && <input type="hidden" name="id" value={journey.id} />}

      <FormAlert error={state.error} success={state.success} />

      <FormSection
        title="Detail Journey"
        description="Entri perjalanan yang tampil di bagian About pada halaman utama."
      >
        <div className="grid gap-5 md:grid-cols-2">
          <Field
            label="Tahun"
            htmlFor="year"
            required
            error={errors.year}
            hint="Contoh: 2024 - 2025 atau 2023."
          >
            <input
              id="year"
              name="year"
              type="text"
              required
              maxLength={60}
              defaultValue={journey?.year ?? ""}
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
              defaultValue={journey?.order ?? nextOrder}
              className={inputClassName}
            />
          </Field>

          <Field
            label="Judul"
            htmlFor="title"
            required
            error={errors.title}
            className="md:col-span-2"
          >
            <input
              id="title"
              name="title"
              type="text"
              required
              maxLength={160}
              defaultValue={journey?.title ?? ""}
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
              defaultValue={journey?.description ?? ""}
              className={textareaClassName}
            />
          </Field>
        </div>
      </FormSection>

      <FormSection
        title="Publikasi"
        description="Status tampil entri journey di halaman publik."
      >
        <CheckboxField
          id="published"
          name="published"
          label="Published"
          hint="Jika aktif, entri journey ditampilkan di halaman utama."
          defaultChecked={journey?.published ?? true}
        />
      </FormSection>

      <FormFooter
        cancelHref="/admin/journey"
        isPending={isPending}
        submitLabel={isEdit ? "Simpan Perubahan" : "Tambah Journey"}
      />
    </form>
  );
}
