import Link from "next/link";

import type { Project } from "@/types/project";
import { ShimmerImage } from "@/components/ui/shimmer-image";

type ProjectListCardProps = {
  project: Project;
};

export function ProjectListCard({ project }: ProjectListCardProps) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block"
    >
      {/* PROJECT IMAGE */}
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl dark:bg-neutral-900">
        <ShimmerImage
          src={project.thumbnail}
          alt={project.title}
          className="transition-transform duration-500 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/5" />
      </div>

      {/* PROJECT INFO */}
      <div className="mt-4 space-y-2">
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-medium uppercase tracking-wider text-neutral-500">
            {project.category}
          </span>

          <span className="text-xs text-neutral-400">
            {project.year}
          </span>
        </div>

        <div className="flex items-center justify-between gap-3">
          <h3 className="text-lg font-semibold tracking-tight transition-colors group-hover:text-neutral-500">
            {project.title}
          </h3>
        </div>

        <p className="line-clamp-2 text-sm leading-relaxed text-neutral-500">
          {project.description}
        </p>

        {/* TECH STACK */}
        <div className="flex flex-wrap gap-2 pt-1">
          {project.tech.slice(0, 3).map((item) => (
            <span
              key={item}
              className="rounded-full border px-2.5 py-1 text-xs text-neutral-500"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}