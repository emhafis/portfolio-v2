import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProjectForm } from "@/components/admin/project-form";
import { AdminPageHeader } from "@/components/admin/page-header";
import { getProjectById } from "@/lib/data/projects";

export const instant = false;

export const metadata: Metadata = {
  title: "Edit Project | Admin CMS",
};

export default async function EditProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const projectId = Number(id);

  if (!Number.isInteger(projectId) || projectId < 1) {
    notFound();
  }

  const project = await getProjectById(projectId);

  if (!project) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <AdminPageHeader
        eyebrow="Projects"
        title="Edit Project"
        description={`Perbarui konten project "${project.title}".`}
      />
      <ProjectForm project={project} nextOrder={project.order} />
    </div>
  );
}
