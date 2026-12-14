import { notFound } from "next/navigation";
import Link from "next/link";

import Navbar from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/layout/container";
import { ProjectGallery } from "@/components/projects/ProjectGallery";

import { activities } from "@/data/activities";
import { ArrowLeft } from "lucide-react";

export const instant = false;

type ActivityDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function ActivityDetailPage({
  params,
}: ActivityDetailPageProps) {
  const { slug } = await params;

  const activity = activities.find((item) => item.slug === slug);

  if (!activity) {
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
              href="/activities"
              className="mb-10 inline-flex items-center gap-2 text-sm text-neutral-500 transition-colors hover:text-foreground"
            >
              <ArrowLeft size={16} />
              Back to Activities
            </Link>

            {/* ACTIVITY GALLERY */}
            <ProjectGallery
              images={activity.images}
              title={activity.title}
            />

            {/* ACTIVITY TITLE */}
            <div className="mt-10 max-w-3xl">
              <p className="mb-3 text-sm font-medium uppercase tracking-widest text-neutral-500">
                {activity.category} · {activity.year}
              </p>

              <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">
                {activity.title}
              </h1>

              <p className="mt-5 text-base leading-relaxed text-neutral-500 md:text-lg">
                {activity.description}
              </p>
            </div>

            {/* ACTIVITY CONTENT */}
            <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-[1fr_280px]">
              {/* LEFT CONTENT */}
              <div>
                <h2 className="text-xl font-semibold tracking-tight">
                  About This Activity
                </h2>

                <p className="mt-4 max-w-2xl leading-8 text-neutral-500">
                  {activity.description}
                </p>
              </div>

              {/* RIGHT SIDEBAR */}
              <aside className="h-fit space-y-8 lg:sticky lg:top-28">
                <div>
                  <h3 className="mb-3 text-sm font-semibold">
                    Activity Details
                  </h3>

                  <div className="space-y-4">
                    <div>
                      <p className="text-xs text-neutral-400">
                        Category
                      </p>
                      <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-300">
                        {activity.category}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-neutral-400">
                        Organization
                      </p>
                      <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-300">
                        {activity.organization}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-neutral-400">
                        Year
                      </p>
                      <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-300">
                        {activity.year}
                      </p>
                    </div>
                  </div>
                </div>
              </aside>
            </div>
          </Container>
        </section>
      </main>

      <Footer />
    </>
  );
}