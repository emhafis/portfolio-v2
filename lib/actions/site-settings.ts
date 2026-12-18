"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import type { FormActionState } from "@/lib/actions/action-state";
import {
  cleanupReplacedUploads,
  cleanupUploadedPaths,
} from "@/lib/actions/utils";
import { requireAdminForAction } from "@/lib/auth/session";
import { getSiteSettings } from "@/lib/data/site-settings";
import {
  FileUploadError,
  saveUploadedFile,
} from "@/lib/storage/file-storage";
import { writeJsonFile } from "@/lib/storage/json-storage";
import type {
  SiteSettings,
  SocialIcon,
  SocialLink,
} from "@/types/site-settings";
import {
  getOptionalFile,
  getText,
  hasErrors,
  parseAssetPath,
  parseEmail,
  parseLines,
  requireText,
  type FieldErrors,
} from "@/lib/validation";

const SOCIAL_ICONS: SocialIcon[] = [
  "github",
  "linkedin",
  "instagram",
  "email",
];

function isValidSocialIcon(value: string): value is SocialIcon {
  return SOCIAL_ICONS.includes(value as SocialIcon);
}

function normalizeSocialUrl(value: string): string | null {
  const trimmed = value.trim();

  if (!trimmed) {
    return null;
  }

  try {
    const url = new URL(trimmed);

    if (!["http:", "https:", "mailto:"].includes(url.protocol)) {
      return null;
    }

    return url.toString();
  } catch {
    return null;
  }
}

export async function saveSiteSettingsAction(
  _previousState: FormActionState | undefined,
  formData: FormData,
): Promise<FormActionState> {
  await requireAdminForAction();

  const errors: FieldErrors = {};
  const name = requireText(formData, "name", "Nama", errors, 120);
  const role = requireText(formData, "role", "Role", errors, 160);
  const bio = requireText(formData, "bio", "Bio", errors, 2000);
  const profileImagePath = parseAssetPath(
    getText(formData, "profileImagePath"),
    "Foto profil",
    errors,
    "profileImagePath",
    false,
  );
  const profileImageFile = getOptionalFile(formData, "profileImage");
  const cartoonImagePath = parseAssetPath(
    getText(formData, "cartoonImagePath"),
    "Foto kartun",
    errors,
    "cartoonImagePath",
    false,
  );
  const cartoonImageFile = getOptionalFile(formData, "cartoonImage");
  const cvUrlPath = parseAssetPath(
    getText(formData, "cvUrlPath"),
    "CV",
    errors,
    "cvUrlPath",
    false,
  );
  const cvFile = getOptionalFile(formData, "cvFile");
  const email = parseEmail(
    getText(formData, "email"),
    "Email kontak",
    errors,
    "email",
  );

  if (!profileImageFile && !profileImagePath) {
    errors.profileImagePath =
      "Foto profil wajib diunggah atau diisi path-nya.";
  }

  const socialLabels = formData.getAll("socialLabel").map(String);
  const socialUsernames = formData.getAll("socialUsername").map(String);
  const socialUrls = formData.getAll("socialUrl").map(String);
  const socialIconValues = formData.getAll("socialIcon").map(String);
  const socialRowCount = Math.max(
    socialLabels.length,
    socialUsernames.length,
    socialUrls.length,
    socialIconValues.length,
  );
  const socialLinks: SocialLink[] = [];
  const socialErrors: string[] = [];

  for (let index = 0; index < socialRowCount; index += 1) {
    const label = (socialLabels[index] ?? "").trim();
    const username = (socialUsernames[index] ?? "").trim();
    const urlInput = (socialUrls[index] ?? "").trim();
    const icon = (socialIconValues[index] ?? "").trim();

    if (!label && !username && !urlInput) {
      continue;
    }

    let rowValid = true;

    if (!label) {
      socialErrors.push(`Label social link baris ${index + 1} wajib diisi.`);
      rowValid = false;
    }

    if (label.length > 80) {
      socialErrors.push(
        `Label social link baris ${index + 1} maksimal 80 karakter.`,
      );
      rowValid = false;
    }

    if (username.length > 80) {
      socialErrors.push(
        `Username social link baris ${index + 1} maksimal 80 karakter.`,
      );
      rowValid = false;
    }

    const normalizedUrl = normalizeSocialUrl(urlInput);

    if (!normalizedUrl) {
      socialErrors.push(
        `URL social link baris ${
          index + 1
        } harus berupa URL http/https/mailto yang valid.`,
      );
      rowValid = false;
    }

    if (!isValidSocialIcon(icon)) {
      socialErrors.push(
        `Ikon social link baris ${index + 1} tidak valid.`,
      );
      rowValid = false;
    }

    if (rowValid && normalizedUrl && isValidSocialIcon(icon)) {
      socialLinks.push({
        label,
        username,
        url: normalizedUrl,
        icon,
      });
    }
  }

  if (socialErrors.length > 0) {
    errors.socialLinks = socialErrors[0];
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
    const existing = await getSiteSettings();
    let profileImage = profileImagePath;
    let cartoonImage = cartoonImagePath;
    let cvUrl = cvUrlPath;

    if (profileImageFile) {
      profileImage = await saveUploadedFile(profileImageFile, "site-settings", {
        kind: "image",
      });
      uploadedPaths.push(profileImage);
    }

    if (cartoonImageFile) {
      cartoonImage = await saveUploadedFile(
        cartoonImageFile,
        "site-settings",
        { kind: "image" },
      );
      uploadedPaths.push(cartoonImage);
    }

    if (cvFile) {
      cvUrl = await saveUploadedFile(cvFile, "site-settings", {
        kind: "pdf",
      });
      uploadedPaths.push(cvUrl);
    }

    const settings: SiteSettings = {
      profile: {
        name,
        role,
        bio,
        profileImage,
        cartoonImage,
        cvUrl,
      },
      currentFocus: parseLines(getText(formData, "currentFocus")),
      contact: { email },
      socialLinks,
    };

    await writeJsonFile<SiteSettings>("site-settings.json", settings);
    saved = true;

    await cleanupReplacedUploads(
      [
        existing.profile.profileImage,
        existing.profile.cartoonImage,
        existing.profile.cvUrl,
      ],
      [profileImage, cartoonImage, cvUrl],
    );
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
  revalidatePath("/admin/settings");
  redirect("/admin/settings?saved=1");
}
