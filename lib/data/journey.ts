import { readCollection } from "@/lib/storage/json-storage";
import type { Journey } from "@/types/journey";

const JOURNEY_FILE = "journey.json";

export async function getJourney(): Promise<Journey[]> {
  return readCollection<Journey>(JOURNEY_FILE);
}

export async function getJourneyItemById(id: number): Promise<Journey | null> {
  const journey = await getJourney();
  return journey.find((item) => item.id === id) ?? null;
}
