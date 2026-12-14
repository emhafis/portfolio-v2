import Navbar from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/layout/container";
import { ActivityCard } from "@/components/activities/ActivityCard";

import { activities } from "@/data/activities";

export default function ActivitiesPage() {
  return (
    <>
      <Navbar />

      <main>
        <section className="py-24">
          <Container>
            {/* PAGE HEADER */}
            <div className="mb-12 max-w-2xl">
              <p className="mb-3 text-sm font-medium uppercase tracking-widest text-neutral-500">
                Beyond Development
              </p>

              <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
                Activities
              </h1>

              <p className="mt-4 text-base leading-relaxed text-neutral-500 md:text-lg">
                A collection of experiences, communities, events, and
                activities that have shaped my personal and professional
                journey beyond coding.
              </p>
            </div>

            {/* ACTIVITY GRID */}
            <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2">
              {activities.map((activity) => (
                <ActivityCard
                  key={activity.id}
                  activity={activity}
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