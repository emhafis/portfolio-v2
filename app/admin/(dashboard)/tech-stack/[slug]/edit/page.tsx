import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { AdminPageHeader } from "@/components/admin/page-header";
import { TechStackForm } from "@/components/admin/tech-stack-form";
import { getTechStack } from "@/lib/data/tech-stack";

export const instant = false;

export const metadata: Metadata = {
  title: "Edit Teknologi | Admin CMS",
};

export default async function EditTechStackPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const techStack = await getTechStack();
  const tech = techStack.find((item) => item.slug === slug);

  if (!tech) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <AdminPageHeader
        eyebrow="Tech Stack"
        title="Edit Teknologi"
        description={`Perbarui teknologi "${tech.name}".`}
      />
      <TechStackForm tech={tech} nextOrder={tech.order} />
    </div>
  );
}
