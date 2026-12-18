import type { Metadata } from "next";

import { ProjectForm } from "@/components/admin/project-form";
import { AdminPageHeader } from "@/components/admin/page-header";
import { getProjects } from "@/lib/data/projects";

export const instant = false;

export const metadata: Metadata = {
  title: "Tambah Project | Admin CMS",
};

export default async function NewProjectPage() {
  const projects = await getProjects();
  const nextOrder =
    projects.reduce((max, project) => Math.max(max, project.order), 0) + 1;

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <AdminPageHeader
        eyebrow="Projects"
        title="Tambah Project"
        description="Isi detail project, media, dan pengaturannya."
      />
      <ProjectForm nextOrder={nextOrder} />
    </div>
  );
}
