import { randomUUID } from "node:crypto";
import { mkdir, unlink, writeFile } from "node:fs/promises";
import path from "node:path";

export const UPLOAD_CATEGORIES = [
  "projects",
  "certificates",
  "activities",
  "tech-stack",
  "site-settings",
] as const;

export type UploadCategory = (typeof UPLOAD_CATEGORIES)[number];

export type UploadKind = "image" | "pdf" | "image-or-pdf";

export interface UploadOptions {
  kind: UploadKind;
  maxSizeBytes?: number;
}

type DetectedFileType =
  | "image/jpeg"
  | "image/png"
  | "image/webp"
  | "image/gif"
  | "application/pdf";

const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024;
const MAX_PDF_SIZE_BYTES = 10 * 1024 * 1024;

const EXTENSION_TO_TYPE: Record<string, DetectedFileType> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".pdf": "application/pdf",
};

const TYPE_TO_EXTENSION: Record<DetectedFileType, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
  "application/pdf": "pdf",
};

const UPLOAD_ROOT = path.join(process.cwd(), "public", "uploads");

export class FileUploadError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "FileUploadError";
  }
}

function isImageType(type: DetectedFileType): boolean {
  return type.startsWith("image/");
}

function getAllowedTypes(kind: UploadKind): DetectedFileType[] {
  if (kind === "image") {
    return ["image/jpeg", "image/png", "image/webp", "image/gif"];
  }

  if (kind === "pdf") {
    return ["application/pdf"];
  }

  return [
    "image/jpeg",
    "image/png",
    "image/webp",
    "image/gif",
    "application/pdf",
  ];
}

function detectFileType(buffer: Buffer): DetectedFileType | null {
  if (
    buffer.length >= 3 &&
    buffer[0] === 0xff &&
    buffer[1] === 0xd8 &&
    buffer[2] === 0xff
  ) {
    return "image/jpeg";
  }

  if (
    buffer.length >= 8 &&
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47 &&
    buffer[4] === 0x0d &&
    buffer[5] === 0x0a &&
    buffer[6] === 0x1a &&
    buffer[7] === 0x0a
  ) {
    return "image/png";
  }

  if (
    buffer.length >= 12 &&
    buffer.subarray(0, 4).toString("ascii") === "RIFF" &&
    buffer.subarray(8, 12).toString("ascii") === "WEBP"
  ) {
    return "image/webp";
  }

  if (
    buffer.length >= 6 &&
    ["GIF87a", "GIF89a"].includes(buffer.subarray(0, 6).toString("ascii"))
  ) {
    return "image/gif";
  }

  if (
    buffer.length >= 5 &&
    buffer.subarray(0, 5).toString("ascii") === "%PDF-"
  ) {
    return "application/pdf";
  }

  return null;
}

export function getUploadUrl(category: UploadCategory, fileName: string): string {
  return `/uploads/${category}/${fileName}`;
}

function resolveUploadPath(publicPath: string): string {
  if (!publicPath.startsWith("/uploads/")) {
    throw new FileUploadError("Path file tidak berada di direktori uploads.");
  }

  const relativePath = publicPath.slice("/uploads/".length);
  const segments = relativePath.split("/");

  if (
    segments.length < 2 ||
    segments.some(
      (segment) => !segment || segment === "." || segment === "..",
    )
  ) {
    throw new FileUploadError("Path file upload tidak valid.");
  }

  const resolved = path.resolve(UPLOAD_ROOT, relativePath);

  if (!resolved.startsWith(`${UPLOAD_ROOT}${path.sep}`)) {
    throw new FileUploadError("Path file upload tidak valid.");
  }

  return resolved;
}

export function isManagedUploadPath(publicPath: string | undefined): boolean {
  if (!publicPath) {
    return false;
  }

  try {
    resolveUploadPath(publicPath);
    return true;
  } catch {
    return false;
  }
}

export function validateUploadMetadata(
  file: File,
  options: UploadOptions,
): DetectedFileType {
  const allowedTypes = getAllowedTypes(options.kind);
  const extension = path.extname(file.name).toLowerCase();
  const declaredType = file.type as DetectedFileType;
  const extensionType = EXTENSION_TO_TYPE[extension];

  if (!extensionType || !allowedTypes.includes(extensionType)) {
    throw new FileUploadError(
      options.kind === "pdf"
        ? "File harus berupa PDF."
        : options.kind === "image"
          ? "File harus berupa gambar JPG, PNG, WEBP, atau GIF."
          : "File harus berupa gambar JPG, PNG, WEBP, GIF, atau PDF.",
    );
  }

  if (!declaredType || !allowedTypes.includes(declaredType)) {
    throw new FileUploadError("Tipe MIME file tidak diizinkan.");
  }

  if (extensionType !== declaredType) {
    throw new FileUploadError("Ekstensi file tidak sesuai dengan tipe MIME.");
  }

  if (file.size <= 0) {
    throw new FileUploadError("File kosong tidak dapat diunggah.");
  }

  const defaultMaxSize = isImageType(extensionType)
    ? MAX_IMAGE_SIZE_BYTES
    : MAX_PDF_SIZE_BYTES;
  const maxSizeBytes = options.maxSizeBytes ?? defaultMaxSize;

  if (file.size > maxSizeBytes) {
    const maxMb = Math.floor(maxSizeBytes / (1024 * 1024));
    throw new FileUploadError(`Ukuran file maksimal ${maxMb}MB.`);
  }

  return extensionType;
}

export async function saveUploadedFile(
  file: File,
  category: UploadCategory,
  options: UploadOptions,
): Promise<string> {
  if (!UPLOAD_CATEGORIES.includes(category)) {
    throw new FileUploadError("Kategori upload tidak valid.");
  }

  const expectedType = validateUploadMetadata(file, options);
  const buffer = Buffer.from(await file.arrayBuffer());
  const detectedType = detectFileType(buffer);

  if (!detectedType) {
    throw new FileUploadError("Isi file tidak dikenali sebagai gambar atau PDF.");
  }

  if (detectedType !== expectedType) {
    throw new FileUploadError("Isi file tidak sesuai dengan tipe yang dideklarasikan.");
  }

  const extension = TYPE_TO_EXTENSION[detectedType];
  const fileName = `${randomUUID()}.${extension}`;
  const categoryDir = path.join(UPLOAD_ROOT, category);
  const targetPath = path.join(categoryDir, fileName);

  await mkdir(categoryDir, { recursive: true });
  await writeFile(targetPath, buffer, { flag: "wx" });

  return getUploadUrl(category, fileName);
}

export async function deleteUploadedFile(publicPath: string): Promise<boolean> {
  if (!isManagedUploadPath(publicPath)) {
    return false;
  }

  const targetPath = resolveUploadPath(publicPath);

  try {
    await unlink(targetPath);
    return true;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      return false;
    }

    throw error;
  }
}

export async function replaceUploadedFile(
  oldPublicPath: string | undefined,
  file: File,
  category: UploadCategory,
  options: UploadOptions,
): Promise<string> {
  const newPublicPath = await saveUploadedFile(file, category, options);

  if (oldPublicPath && oldPublicPath !== newPublicPath) {
    await deleteUploadedFile(oldPublicPath);
  }

  return newPublicPath;
}
