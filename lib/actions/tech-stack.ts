"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import type { FormActionState } from "@/lib/actions/action-state";
import {
  cleanupReplacedUploads,
  cleanupUploadedPaths,
} from "@/lib/actions/utils";
import { requireAdminForAction } from "@/lib/auth/session";
import { getTechStack } from "@/lib/data/tech-stack";
import {
  FileUploadError,
  saveUploadedFile,
} from "@/lib/storage/file-storage";
import { writeCollection } from "@/lib/storage/json-storage";
import type { TechStack } from "@/types/tech-stack";
import {
  getOptionalFile,
  getText,
  hasErrors,
  parseAssetPath,
  parseOrder,
  requireText,
  resolveSlug,
  type FieldErrors,
} from "@/lib/validation";

export async function saveTechStackAction(
  _previousState: FormActionState | undefined,
  formData: FormData,
): Promise<FormActionState> {
  await requireAdminForAction();

  const errors: FieldErrors = {};
  const name = requireText(formData, "name", "Nama teknologi", errors, 80);
  const slug = resolveSlug(getText(formData, "slug"), name, errors, "slug");
  const order = parseOrder(formData, errors);
  const iconPath = parseAssetPath(
    getText(formData, "iconPath"),
    "Ikon",
    errors,
    "iconPath",
    false,
  );
  const iconFile = getOptionalFile(formData, "icon");

  if (!iconFile && !iconPath) {
    errors.iconPath = "Ikon wajib diunggah atau diisi path-nya.";
  }

  const originalSlug = getText(formData, "originalSlug").toLowerCase();
  const items = await getTechStack();
  const existing = originalSlug
    ? items.find((item) => item.slug === originalSlug)
    : undefined;

  if (originalSlug && !existing) {
    return { error: "Teknologi tidak ditemukan." };
  }

  if (!errors.slug) {
    if (items.some((item) => item.slug === slug && item.slug !== originalSlug)) {
      errors.slug = "Slug sudah digunakan teknologi lain.";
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
    let icon = iconPath;

    if (iconFile) {
      icon = await saveUploadedFile(iconFile, "tech-stack", {
        kind: "image",
      });
      uploadedPaths.push(icon);
    }

    const data: TechStack = { name, slug, icon, order };

    if (existing) {
      const index = items.findIndex(
        (item) => item.slug === originalSlug,
      );
      const nextItems = [...items];
      nextItems[index] = data;
      await writeCollection<TechStack>("tech-stack.json", nextItems);
      saved = true;
      await cleanupReplacedUploads([existing.icon], [icon]);
    } else {
      await writeCollection<TechStack>("tech-stack.json", [...items, data]);
      saved = true;
    }
  } catch (error) {
    if (!saved) {
      await cleanupUploadedPaths(uploadedPaths);
    }

    if (error instanceof FileUploadError) {
      return { error: error.message };
    }

    throw error;
  }

  revalidatePath("/admin");
  revalidatePath("/admin/tech-stack");
  redirect("/admin/tech-stack");
}

export async function deleteTechStackAction(
  formData: FormData,
): Promise<void> {
  await requireAdminForAction();

  const slug = getText(formData, "slug");
  const items = await getTechStack();
  const target = items.find((item) => item.slug === slug);

  if (target) {
    await writeCollection<TechStack>(
      "tech-stack.json",
      items.filter((item) => item.slug !== slug),
    );
    await cleanupUploadedPaths([target.icon]);
  }

  revalidatePath("/admin");
  revalidatePath("/admin/tech-stack");
  redirect("/admin/tech-stack");
}
