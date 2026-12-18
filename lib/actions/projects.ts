"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import type { FormActionState } from "@/lib/actions/action-state";
import {
  cleanupReplacedUploads,
  cleanupUploadedPaths,
} from "@/lib/actions/utils";
import { requireAdminForAction } from "@/lib/auth/session";
import { getProjectById, getProjects } from "@/lib/data/projects";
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
import type { Project } from "@/types/project";
import {
  getCheckbox,
  getFiles,
  getOptionalFile,
  getText,
  hasErrors,
  parseAssetPath,
  parseLines,
  parseOptionalUrl,
  parseOrder,
  requireText,
  resolveSlug,
  type FieldErrors,
} from "@/lib/validation";

export async function saveProjectAction(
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
      return { error: "Data project tidak valid." };
    }

    id = parsedId;
  }

  const title = requireText(formData, "title", "Judul", errors, 160);
  const slug = resolveSlug(getText(formData, "slug"), title, errors, "slug");
  const category = requireText(
    formData,
    "category",
    "Kategori",
    errors,
    120,
  );
  const year = getText(formData, "year");

  if (year.length > 60) {
    errors.year = "Tahun maksimal 60 karakter.";
  }

  const description = requireText(
    formData,
    "description",
    "Deskripsi",
    errors,
    2000,
  );
  const demo = parseOptionalUrl(
    getText(formData, "demo"),
    "Demo URL",
    errors,
    "demo",
  );
  const github = parseOptionalUrl(
    getText(formData, "github"),
    "GitHub URL",
    errors,
    "github",
  );
  const order = parseOrder(formData, errors);
  const published = getCheckbox(formData, "published");
  const featured = getCheckbox(formData, "featured");
  const thumbnailPath = parseAssetPath(
    getText(formData, "thumbnailPath"),
    "Thumbnail",
    errors,
    "thumbnailPath",
    false,
  );
  const thumbnailFile = getOptionalFile(formData, "thumbnail");
  const imageFiles = getFiles(formData, "images");

  if (!thumbnailFile && !thumbnailPath) {
    errors.thumbnailPath = "Thumbnail wajib diunggah atau diisi path-nya.";
  }

  const additionalImages: string[] = [];

  for (const rawPath of parseLines(getText(formData, "galleryPaths"))) {
    const validPath = parseAssetPath(
      rawPath,
      "Path galeri",
      errors,
      "galleryPaths",
    );

    if (validPath) {
      additionalImages.push(validPath);
    }
  }

  let existing: Project | null = null;

  if (id !== null) {
    existing = await getProjectById(id);

    if (!existing) {
      return { error: "Project tidak ditemukan." };
    }
  }

  if (!errors.slug) {
    const projects = await getProjects();

    if (projects.some((project) => project.slug === slug && project.id !== id)) {
      errors.slug = "Slug sudah digunakan project lain.";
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
    let thumbnail = thumbnailPath;

    if (thumbnailFile) {
      thumbnail = await saveUploadedFile(thumbnailFile, "projects", {
        kind: "image",
      });
      uploadedPaths.push(thumbnail);
    }

    let images: string[] = [];

    if (existing) {
      const removeSet = new Set(
        formData.getAll("removeImages").map((value) => String(value)),
      );
      images = existing.images.filter((image) => !removeSet.has(image));
    }

    images.push(...additionalImages);

    for (const imageFile of imageFiles) {
      const uploadedPath = await saveUploadedFile(imageFile, "projects", {
        kind: "image",
      });
      uploadedPaths.push(uploadedPath);
      images.push(uploadedPath);
    }

    images = Array.from(new Set(images));

    const data = {
      slug,
      title,
      description,
      category,
      year,
      thumbnail,
      images,
      tech: parseLines(getText(formData, "tech")),
      learned: parseLines(getText(formData, "learned")),
      demo,
      github,
      published,
      featured,
      order,
    };

    if (id !== null && existing) {
      const updated = await updateRecord<Project>("projects.json", id, data);

      if (!updated) {
        throw new JsonStorageError("Project tidak ditemukan.");
      }

      saved = true;
      await cleanupReplacedUploads(
        [existing.thumbnail, ...existing.images],
        [updated.thumbnail, ...updated.images],
      );
    } else {
      await createRecord<Project>("projects.json", data);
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
  revalidatePath("/admin/projects");
  redirect("/admin/projects");
}

export async function toggleProjectPublishedAction(
  formData: FormData,
): Promise<void> {
  await requireAdminForAction();

  const id = Number(getText(formData, "id"));
  const project = Number.isInteger(id) ? await getProjectById(id) : null;

  if (!project) {
    return;
  }

  await updateRecord<Project>("projects.json", id, {
    published: !project.published,
  });
  revalidatePath("/admin");
  revalidatePath("/admin/projects");
}

export async function deleteProjectAction(formData: FormData): Promise<void> {
  await requireAdminForAction();

  const id = Number(getText(formData, "id"));

  if (Number.isInteger(id)) {
    const removed = await deleteRecord<Project>("projects.json", id);

    if (removed) {
      await cleanupUploadedPaths([removed.thumbnail, ...removed.images]);
    }
  }

  revalidatePath("/admin");
  revalidatePath("/admin/projects");
  redirect("/admin/projects");
}
