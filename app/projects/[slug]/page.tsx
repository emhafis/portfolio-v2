import { notFound } from "next/navigation";
import Link from "next/link";

import Navbar from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/layout/container";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { TechStackList } from "@/components/projects/TechStackList";

import { techStack } from "@/data/tech-stack";
import { projects } from "@/data/projects";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";

export const instant = false;

type ProjectDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { slug } = await params;

  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <Navbar />

      <main>
        <section className="py-16 md:py-24">
          <Container>
            {/* BACK BUTTON */}
            <Link
              href="/projects"
              className="mb-10 inline-flex items-center gap-2 text-sm text-neutral-500 transition-colors hover:text-foreground"
            >
              <ArrowLeft size={16} />
              Back to Projects
            </Link>

            {/* PROJECT GALLERY */}
            <ProjectGallery
              images={project.images}
              title={project.title}
            />

            {/* PROJECT TITLE */}
            <div className="mt-10 max-w-3xl">
              <p className="mb-3 text-sm font-medium uppercase tracking-widest text-neutral-500">
                {project.category} · {project.year}
              </p>

              <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">
                {project.title}
              </h1>

              <p className="mt-5 text-base leading-relaxed text-neutral-500 md:text-lg">
                {project.description}
              </p>
            </div>

            {/* PROJECT CONTENT */}
            <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-[1fr_280px]">
              {/* LEFT CONTENT */}
              <div>
                <h2 className="text-xl font-semibold tracking-tight">
                  About This Project
                </h2>

                <p className="mt-4 max-w-2xl leading-8 text-neutral-500">
                  {project.description}
                </p>
              </div>

              {/* RIGHT SIDEBAR */}
              <aside className="h-fit space-y-8 lg:sticky lg:top-28">
                {/* TECH STACK */}
                <div>
                  <h3 className="mb-4 text-sm font-semibold">
                    Tech Stack
                  </h3>

                  <TechStackList
                    items={techStack.filter((tech) =>
                      project.tech.includes(tech.name)
                    )}
                  />
                </div>

                {/* WHAT I LEARNED */}
                <div>
                  <h3 className="mb-3 text-sm font-semibold">
                    What I Learned
                  </h3>

                  <ul className="space-y-2">
                    {project.learned.map((item) => (
                      <li
                        key={item}
                        className="text-sm leading-relaxed text-neutral-500"
                      >
                        — {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* PROJECT LINKS */}
                {(project.demo || project.github) && (
                  <div>
                    <h3 className="mb-3 text-sm font-semibold">
                      Project Links
                    </h3>

                    <div className="flex flex-col gap-3">
                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-sm text-neutral-500 transition-colors hover:text-foreground"
                        >
                          <ExternalLink size={15} />
                          Live Demo
                        </a>
                      )}

                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-sm text-neutral-500 transition-colors hover:text-foreground"
                        >
                          <FaGithub size={15} />
                          Source Code
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </aside>
            </div>
          </Container>
        </section>
      </main>

      <Footer />
    </>
  );
}