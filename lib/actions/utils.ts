import { deleteUploadedFile } from "@/lib/storage/file-storage";

export async function cleanupUploadedPaths(paths: string[]): Promise<void> {
  await Promise.allSettled(
    paths.map((filePath) => deleteUploadedFile(filePath)),
  );
}

export async function cleanupReplacedUploads(
  oldPaths: Array<string | undefined>,
  newPaths: Array<string | undefined>,
): Promise<void> {
  const keep = new Set(newPaths.filter((value): value is string => Boolean(value)));
  const stale = oldPaths.filter(
    (value): value is string => Boolean(value) && !keep.has(value as string),
  );

  await cleanupUploadedPaths(stale);
}
