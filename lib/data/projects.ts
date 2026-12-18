import { readCollection } from "@/lib/storage/json-storage";
import type { Project } from "@/types/project";

const PROJECTS_FILE = "projects.json";

export async function getProjects(): Promise<Project[]> {
  return readCollection<Project>(PROJECTS_FILE);
}

export async function getProjectById(id: number): Promise<Project | null> {
  const projects = await getProjects();
  return projects.find((project) => project.id === id) ?? null;
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const projects = await getProjects();
  return projects.find((project) => project.slug === slug) ?? null;
}
