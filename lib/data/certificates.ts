import { readCollection } from "@/lib/storage/json-storage";
import type { Certificate } from "@/types/certificate";

const CERTIFICATES_FILE = "certificates.json";

export async function getCertificates(): Promise<Certificate[]> {
  return readCollection<Certificate>(CERTIFICATES_FILE);
}

export async function getCertificateById(
  id: number,
): Promise<Certificate | null> {
  const certificates = await getCertificates();
  return certificates.find((certificate) => certificate.id === id) ?? null;
}
