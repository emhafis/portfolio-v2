import Link from "next/link";
import { Container } from "@/components/layout/container";
import { ProjectCard } from "@/components/ui/project-card";
import { projects } from "@/data/projects";

import { ArrowUpRight } from "lucide-react";

const featuredSlugs = [
  "patrol-management-system",
  "taksim-hospital-web",
  "joeragan-properti-profile-website",
];

const featuredProjects = featuredSlugs
  .map((slug) => projects.find((project) => project.slug === slug))
  .filter((project): project is NonNullable<typeof project> => Boolean(project));

export function FeaturedProjects() {
  return (
    <section
      id="projects"
      className="bg-white py-24 dark:bg-neutral-950"
    >
      <Container>
        {/* Section Header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm text-neutral-500 dark:text-neutral-400">
              Portfolio
            </p>

            <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
              Selected Work.
            </h2>

            <p className="mt-3 max-w-md text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
              A collection of projects, experiments, and ideas
              brought to life.
            </p>
          </div>

          <Link
            href="/projects"
            className="text-sm font-medium transition-colors hover:text-neutral-500 flex gap-2"
          >
            Explore all projects
            <ArrowUpRight
              size={20}
              className="text-neutral-500 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </div>

        {/* Project Grid */}
        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-3">
          {featuredProjects.map((project) => (
            <ProjectCard
              key={project.slug}
              title={project.title}
              category={project.category}
              description={project.description}
              image={project.thumbnail}
              technologies={project.tech.slice(0, 3)}
              href={`/projects/${project.slug}`}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
