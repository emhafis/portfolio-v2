"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import type { FormActionState } from "@/lib/actions/action-state";
import {
  cleanupReplacedUploads,
  cleanupUploadedPaths,
} from "@/lib/actions/utils";
import { requireAdminForAction } from "@/lib/auth/session";
import { getCertificateById } from "@/lib/data/certificates";
import {
  FileUploadError,
  saveUploadedFile,
} from "@/lib/storage/file-storage";
import {
  createRecord,
  deleteRecord,
  JsonStorageError,
  updateRecord,
} from "@/lib/storage/json-storage";
import type { Certificate } from "@/types/certificate";
import {
  getCertificateTypeFromPath,
  getCheckbox,
  getOptionalFile,
  getText,
  hasErrors,
  parseAssetPath,
  parseOrder,
  requireText,
  type FieldErrors,
} from "@/lib/validation";

export async function saveCertificateAction(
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
      return { error: "Data sertifikat tidak valid." };
    }

    id = parsedId;
  }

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
  const certificatePath = parseAssetPath(
    getText(formData, "certificatePath"),
    "File sertifikat",
    errors,
    "certificatePath",
    false,
  );
  const file = getOptionalFile(formData, "file");

  if (!file && !certificatePath) {
    errors.certificatePath =
      "File sertifikat wajib diunggah atau diisi path-nya.";
  }

  if (!file && certificatePath && !errors.certificatePath) {
    if (!getCertificateTypeFromPath(certificatePath)) {
      errors.certificatePath =
        "File harus berekstensi .jpg, .jpeg, .png, .webp, .gif, atau .pdf.";
    }
  }

  let existing: Certificate | null = null;

  if (id !== null) {
    existing = await getCertificateById(id);

    if (!existing) {
      return { error: "Sertifikat tidak ditemukan." };
    }
  }

  if (hasErrors(errors)) {
    return {
      error: "Periksa kembali data yang belum sesuai.",
      fieldErrors: errors,
    };
  }

  const uploadedPaths: string[] = [];
  let saved = false;

  try {
    let image = certificatePath;

    if (file) {
      image = await saveUploadedFile(file, "certificates", {
        kind: "image-or-pdf",
      });
      uploadedPaths.push(image);
    }

    const type = getCertificateTypeFromPath(image);

    if (!type) {
      errors.certificatePath =
        "File harus berekstensi .jpg, .jpeg, .png, .webp, .gif, atau .pdf.";
      await cleanupUploadedPaths(uploadedPaths);
      return {
        error: "Periksa kembali data yang belum sesuai.",
        fieldErrors: errors,
      };
    }

    const data = {
      title,
      description,
      image,
      type,
      published,
      order,
    };

    if (id !== null && existing) {
      const updated = await updateRecord<Certificate>(
        "certificates.json",
        id,
        data,
      );

      if (!updated) {
        throw new JsonStorageError("Sertifikat tidak ditemukan.");
      }

      saved = true;
      await cleanupReplacedUploads(
        [existing.image],
        [updated.image],
      );
    } else {
      await createRecord<Certificate>("certificates.json", data);
      saved = true;
    }
  } catch (error) {
    if (!saved) {
      await cleanupUploadedPaths(uploadedPaths);
    }

    if (error instanceof FileUploadError || error instanceof JsonStorageError) {
      return { error: error.message };
    }

    throw error;
  }

  revalidatePath("/admin");
  revalidatePath("/admin/certificates");
  redirect("/admin/certificates");
}

export async function toggleCertificatePublishedAction(
  formData: FormData,
): Promise<void> {
  await requireAdminForAction();

  const id = Number(getText(formData, "id"));
  const certificate = Number.isInteger(id)
    ? await getCertificateById(id)
    : null;

  if (!certificate) {
    return;
  }

  await updateRecord<Certificate>("certificates.json", id, {
    published: !certificate.published,
  });
  revalidatePath("/admin");
  revalidatePath("/admin/certificates");
}

export async function deleteCertificateAction(
  formData: FormData,
): Promise<void> {
  await requireAdminForAction();

  const id = Number(getText(formData, "id"));

  if (Number.isInteger(id)) {
    const removed = await deleteRecord<Certificate>("certificates.json", id);

    if (removed) {
      await cleanupUploadedPaths([removed.image]);
    }
  }

  revalidatePath("/admin");
  revalidatePath("/admin/certificates");
  redirect("/admin/certificates");
}
