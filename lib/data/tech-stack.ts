import { readCollection } from "@/lib/storage/json-storage";
import type { TechStack } from "@/types/tech-stack";

const TECH_STACK_FILE = "tech-stack.json";

export async function getTechStack(): Promise<TechStack[]> {
  return readCollection<TechStack>(TECH_STACK_FILE);
}
