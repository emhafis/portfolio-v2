import { randomUUID } from "node:crypto";
import { mkdir, readFile, rename, unlink, writeFile } from "node:fs/promises";
import path from "node:path";

const DATA_DIR = path.join(process.cwd(), "data");
const FILE_NAME_PATTERN = /^[a-z0-9-]+\.json$/;

const fileLocks = new Map<string, Promise<unknown>>();

export class JsonStorageError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "JsonStorageError";
  }
}

function resolveDataFile(fileName: string): string {
  if (!FILE_NAME_PATTERN.test(fileName)) {
    throw new JsonStorageError(`Invalid data file name: ${fileName}`);
  }

  const resolved = path.resolve(DATA_DIR, fileName);

  if (!resolved.startsWith(`${DATA_DIR}${path.sep}`)) {
    throw new JsonStorageError(`Data file path escapes data directory: ${fileName}`);
  }

  return resolved;
}

function withFileLock<T>(fileName: string, task: () => Promise<T>): Promise<T> {
  const previous = fileLocks.get(fileName) ?? Promise.resolve();
  const current = previous.then(task, task);
  fileLocks.set(
    fileName,
    current.then(
      () => undefined,
      () => undefined,
    ),
  );
  return current;
}

function cloneFallback<T>(fallback: T): T {
  return typeof structuredClone === "function"
    ? structuredClone(fallback)
    : fallback;
}

export async function readJsonFile<T>(
  fileName: string,
  fallback: T,
): Promise<T> {
  const filePath = resolveDataFile(fileName);

  try {
    const raw = await readFile(filePath, "utf8");

    if (!raw.trim()) {
      return cloneFallback(fallback);
    }

    return JSON.parse(raw) as T;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      return cloneFallback(fallback);
    }

    if (error instanceof SyntaxError) {
      throw new JsonStorageError(`Invalid JSON in ${fileName}`);
    }

    throw error;
  }
}

async function writeJsonFileAtomicUnlocked<T>(
  fileName: string,
  data: T,
): Promise<void> {
  const filePath = resolveDataFile(fileName);
  const tempPath = `${filePath}.${randomUUID()}.tmp`;

  await mkdir(DATA_DIR, { recursive: true });

  try {
    await writeFile(tempPath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
    await rename(tempPath, filePath);
  } catch (error) {
    await unlink(tempPath).catch(() => undefined);
    throw error;
  }
}

export function writeJsonFile<T>(fileName: string, data: T): Promise<void> {
  return withFileLock(fileName, () => writeJsonFileAtomicUnlocked(fileName, data));
}

export async function readCollection<T>(fileName: string): Promise<T[]> {
  const data = await readJsonFile<unknown>(fileName, []);

  if (!Array.isArray(data)) {
    throw new JsonStorageError(`Expected an array in ${fileName}`);
  }

  return data as T[];
}

export function writeCollection<T>(
  fileName: string,
  items: T[],
): Promise<void> {
  if (!Array.isArray(items)) {
    throw new JsonStorageError(`Expected an array for ${fileName}`);
  }

  return writeJsonFile(fileName, items);
}

export function createRecord<T extends { id: number }>(
  fileName: string,
  data: Omit<T, "id">,
): Promise<T> {
  return withFileLock(fileName, async () => {
    const items = await readCollection<T>(fileName);
    const nextId =
      items.reduce((max, item) => Math.max(max, item.id), 0) + 1;
    const record = { ...data, id: nextId } as T;

    await writeJsonFileAtomicUnlocked(fileName, [...items, record]);
    return record;
  });
}

export function updateRecord<T extends { id: number }>(
  fileName: string,
  id: number,
  patch: Partial<Omit<T, "id">>,
): Promise<T | null> {
  return withFileLock(fileName, async () => {
    const items = await readCollection<T>(fileName);
    const index = items.findIndex((item) => item.id === id);

    if (index === -1) {
      return null;
    }

    const updated = {
      ...items[index],
      ...patch,
      id: items[index].id,
    } as T;
    const nextItems = [...items];
    nextItems[index] = updated;

    await writeJsonFileAtomicUnlocked(fileName, nextItems);
    return updated;
  });
}

export function deleteRecord<T extends { id: number }>(
  fileName: string,
  id: number,
): Promise<T | null> {
  return withFileLock(fileName, async () => {
    const items = await readCollection<T>(fileName);
    const index = items.findIndex((item) => item.id === id);

    if (index === -1) {
      return null;
    }

    const [removed] = items.splice(index, 1);
    await writeJsonFileAtomicUnlocked(fileName, items);
    return removed;
  });
}
