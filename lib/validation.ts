export type FieldErrors = Record<string, string>;

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const CERTIFICATE_IMAGE_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp", ".gif"];

export function getText(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

export function getCheckbox(formData: FormData, key: string): boolean {
  const value = formData.get(key);
  return value === "on" || value === "true" || value === "1";
}

function isFileValue(value: FormDataEntryValue | null): value is File {
  return (
    typeof value === "object" &&
    value !== null &&
    typeof value.name === "string" &&
    typeof value.size === "number" &&
    typeof value.type === "string" &&
    typeof value.arrayBuffer === "function"
  );
}

export function getOptionalFile(
  formData: FormData,
  key: string,
): File | null {
  const value = formData.get(key);

  if (isFileValue(value) && value.size > 0 && value.name) {
    return value;
  }

  return null;
}

export function getFiles(formData: FormData, key: string): File[] {
  return formData
    .getAll(key)
    .filter(
      (value): value is File =>
        isFileValue(value) && value.size > 0 && Boolean(value.name),
    );
}

export function requireText(
  formData: FormData,
  key: string,
  label: string,
  errors: FieldErrors,
  maxLength = 255,
): string {
  const value = getText(formData, key);

  if (!value) {
    errors[key] = `${label} wajib diisi.`;
  } else if (value.length > maxLength) {
    errors[key] = `${label} maksimal ${maxLength} karakter.`;
  }

  return value;
}

export function parseOrder(
  formData: FormData,
  errors: FieldErrors,
  field = "order",
): number {
  const raw = getText(formData, field);
  const value = Number(raw);

  if (!Number.isInteger(value) || value < 1 || value > 9999) {
    errors[field] = "Urutan harus berupa angka 1 sampai 9999.";
    return 1;
  }

  return value;
}

export function slugify(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-{2,}/g, "-");
}

export function resolveSlug(
  rawSlug: string,
  source: string,
  errors: FieldErrors,
  field = "slug",
): string {
  const slug = (rawSlug.trim() || slugify(source)).toLowerCase();

  if (!slug) {
    errors[field] = "Slug wajib diisi.";
    return "";
  }

  if (slug.length > 100) {
    errors[field] = "Slug maksimal 100 karakter.";
    return slug;
  }

  if (!SLUG_PATTERN.test(slug)) {
    errors[field] =
      "Slug hanya boleh berisi huruf kecil, angka, dan tanda hubung.";
  }

  return slug;
}

export function parseAssetPath(
  value: string,
  label: string,
  errors: FieldErrors,
  field: string,
  required = true,
): string {
  const trimmed = value.trim();

  if (!trimmed) {
    if (required) {
      errors[field] = `${label} wajib diisi.`;
    }

    return "";
  }

  if (
    !trimmed.startsWith("/") ||
    trimmed.startsWith("//") ||
    trimmed.includes("..") ||
    /\s/.test(trimmed)
  ) {
    errors[field] = `${label} harus berupa path lokal yang diawali "/".`;
    return "";
  }

  return trimmed;
}

export function parseOptionalUrl(
  value: string,
  label: string,
  errors: FieldErrors,
  field: string,
  allowedProtocols: string[] = ["http:", "https:"],
): string | undefined {
  const trimmed = value.trim();

  if (!trimmed) {
    return undefined;
  }

  try {
    const url = new URL(trimmed);

    if (!allowedProtocols.includes(url.protocol)) {
      errors[field] = `${label} harus menggunakan protokol ${allowedProtocols
        .map((protocol) => protocol.replace(":", ""))
        .join("/")}.`;
      return undefined;
    }

    return url.toString();
  } catch {
    errors[field] = `${label} harus berupa URL yang valid.`;
    return undefined;
  }
}

export function parseEmail(
  value: string,
  label: string,
  errors: FieldErrors,
  field: string,
  required = true,
): string {
  const trimmed = value.trim();

  if (!trimmed) {
    if (required) {
      errors[field] = `${label} wajib diisi.`;
    }

    return "";
  }

  if (!EMAIL_PATTERN.test(trimmed)) {
    errors[field] = `${label} harus berupa alamat email yang valid.`;
  }

  return trimmed;
}

export function parseLines(value: string): string[] {
  const seen = new Set<string>();
  const result: string[] = [];

  for (const line of value.split(/\r?\n/)) {
    const trimmed = line.trim();

    if (trimmed && !seen.has(trimmed)) {
      seen.add(trimmed);
      result.push(trimmed);
    }
  }

  return result;
}

export function getCertificateTypeFromPath(
  path: string,
): "image" | "pdf" | null {
  const lowerPath = path.toLowerCase();

  if (lowerPath.endsWith(".pdf")) {
    return "pdf";
  }

  if (CERTIFICATE_IMAGE_EXTENSIONS.some((ext) => lowerPath.endsWith(ext))) {
    return "image";
  }

  return null;
}

export function hasErrors(errors: FieldErrors): boolean {
  return Object.keys(errors).length > 0;
}
