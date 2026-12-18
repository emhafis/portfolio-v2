import type { Metadata } from "next";

import { AdminPageHeader } from "@/components/admin/page-header";
import { TechStackForm } from "@/components/admin/tech-stack-form";
import { getTechStack } from "@/lib/data/tech-stack";

export const instant = false;

export const metadata: Metadata = {
  title: "Tambah Teknologi | Admin CMS",
};

export default async function NewTechStackPage() {
  const techStack = await getTechStack();
  const nextOrder =
    techStack.reduce((max, tech) => Math.max(max, tech.order), 0) + 1;

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <AdminPageHeader
        eyebrow="Tech Stack"
        title="Tambah Teknologi"
        description="Tambahkan teknologi baru beserta ikonnya."
      />
      <TechStackForm nextOrder={nextOrder} />
    </div>
  );
}
