"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import type { FormActionState } from "@/lib/actions/action-state";
import { requireAdminForAction } from "@/lib/auth/session";
import { getJourneyItemById } from "@/lib/data/journey";
import {
  createRecord,
  deleteRecord,
  JsonStorageError,
  updateRecord,
} from "@/lib/storage/json-storage";
import type { Journey } from "@/types/journey";
import {
  getCheckbox,
  getText,
  hasErrors,
  parseOrder,
  requireText,
  type FieldErrors,
} from "@/lib/validation";

export async function saveJourneyAction(
  _previousState: FormActionState | undefined,
  formData: FormData,
): Promise<FormActionState> {
  await requireAdminForAction();

  const errors: FieldErrors = {};
  const rawId = getText(formData, "id");
  let id: number | null = null;

  if (rawId) {
    const parsedId = Number(rawId);

    if (!Number.isInteger(parsedId) || parsedId < 1) {
      return { error: "Data journey tidak valid." };
    }

    id = parsedId;
  }

  const year = requireText(formData, "year", "Tahun", errors, 60);
  const title = requireText(formData, "title", "Judul", errors, 160);
  const description = requireText(
    formData,
    "description",
    "Deskripsi",
    errors,
    2000,
  );
  const order = parseOrder(formData, errors);
  const published = getCheckbox(formData, "published");

  let existing: Journey | null = null;

  if (id !== null) {
    existing = await getJourneyItemById(id);

    if (!existing) {
      return { error: "Journey tidak ditemukan." };
    }
  }

  if (hasErrors(errors)) {
    return {
      error: "Periksa kembali data yang belum sesuai.",
      fieldErrors: errors,
    };
  }

  const data = { year, title, description, published, order };

  try {
    if (id !== null && existing) {
      const updated = await updateRecord<Journey>("journey.json", id, data);

      if (!updated) {
        throw new JsonStorageError("Journey tidak ditemukan.");
      }
    } else {
      await createRecord<Journey>("journey.json", data);
    }
  } catch (error) {
    if (error instanceof JsonStorageError) {
      return { error: error.message };
    }

    throw error;
  }

  revalidatePath("/admin");
  revalidatePath("/admin/journey");
  redirect("/admin/journey");
}

export async function toggleJourneyPublishedAction(
  formData: FormData,
): Promise<void> {
  await requireAdminForAction();

  const id = Number(getText(formData, "id"));
  const journey = Number.isInteger(id) ? await getJourneyItemById(id) : null;

  if (!journey) {
    return;
  }

  await updateRecord<Journey>("journey.json", id, {
    published: !journey.published,
  });
  revalidatePath("/admin");
  revalidatePath("/admin/journey");
}

export async function deleteJourneyAction(formData: FormData): Promise<void> {
  await requireAdminForAction();

  const id = Number(getText(formData, "id"));

  if (Number.isInteger(id)) {
    await deleteRecord<Journey>("journey.json", id);
  }

  revalidatePath("/admin");
  revalidatePath("/admin/journey");
  redirect("/admin/journey");
}
