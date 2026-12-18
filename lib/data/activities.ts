import { readCollection } from "@/lib/storage/json-storage";
import type { Activity } from "@/types/activity";

const ACTIVITIES_FILE = "activities.json";

export async function getActivities(): Promise<Activity[]> {
  return readCollection<Activity>(ACTIVITIES_FILE);
}

export async function getActivityById(id: number): Promise<Activity | null> {
  const activities = await getActivities();
  return activities.find((activity) => activity.id === id) ?? null;
}

export async function getActivityBySlug(slug: string): Promise<Activity | null> {
  const activities = await getActivities();
  return activities.find((activity) => activity.slug === slug) ?? null;
}
