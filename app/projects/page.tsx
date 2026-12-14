import Navbar from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/layout/container";
import { ProjectListCard } from "@/components/projects/ProjectListCard";

import { projects } from "@/data/projects";

export default function ProjectsPage() {
  return (
    <>
      <Navbar />

      <main>
        <section className="py-24">
          <Container>
            {/* PAGE HEADER */}
            <div className="mb-12 max-w-2xl">
              <p className="mb-3 text-sm font-medium uppercase tracking-widest text-neutral-500">
                My Works
              </p>

              <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
                Projects
              </h1>

              <p className="mt-4 text-base leading-relaxed text-neutral-500 md:text-lg">
                A collection of projects I&apos;ve worked on, exploring ideas,
                building experiences, and continuously learning along the way.
              </p>
            </div>

            {/* PROJECT GRID */}
            <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2">
              {projects.map((project) => (
                <ProjectListCard
                  key={project.id}
                  project={project}
                />
              ))}
            </div>
          </Container>
        </section>
      </main>

      <Footer />
    </>
  );
}
