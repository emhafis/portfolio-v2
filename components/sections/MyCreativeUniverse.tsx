import Link from "next/link";
import { Container } from "@/components/layout/container";
import { ShimmerImage } from "@/components/ui/shimmer-image";
import { ArrowUpRight } from "lucide-react";

export function MyCreativeUniverse() {
  return (
    <section
      id="activities"
      className="bg-neutral-100 py-24 dark:bg-neutral-950"
    >
      <Container>
        {/* Section Header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm text-neutral-500 dark:text-neutral-400">
              Outside the Code
            </p>

            <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
              The Other Side of Me.
            </h2>

            <p className="mt-3 max-w-md text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
              Things I enjoy, communities I grow with, and the curiosity
              that keeps me moving.
            </p>
          </div>

          <Link
            href="/activities"
            className="text-sm font-medium transition-colors hover:text-neutral-500 flex gap-2"
          >
            See all activities
            <ArrowUpRight
              size={20}
              className="text-neutral-500 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </div>

        {/* Bento Canvas */}
        <div className="mt-12 rounded-[2rem] border border-neutral-300 bg-neutral-900 p-2 shadow-xl dark:border-neutral-800 sm:p-3">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">

            {/* Introduction */}
            <div className="col-span-2 flex min-h-[220px] flex-col justify-between rounded-2xl bg-neutral-950 p-6 text-white sm:p-8">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">
                Off the Clock
              </p>

              <div>
                <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                  More Than
                  <br />
                  Just Code.
                </h2>

                <p className="mt-3 max-w-sm text-sm leading-relaxed text-neutral-400">
                  A small corner for the hobbies, people, and moments
                  that shape who I am.
                </p>
              </div>
            </div>

            {/* Creative Visual */}
            <div className="group relative min-h-[220px] overflow-hidden rounded-2xl bg-neutral-800">
              <ShimmerImage
                src="https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?auto=format&fit=crop&w=800&q=80"
                alt="Abstract creative artwork"
                className="transition-transform duration-700 ease-out group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

              <span className="absolute bottom-4 left-4 z-10 text-xs font-medium text-white">
                Visual Craft
              </span>
            </div>

            {/* Organization Visual */}
            <div className="group relative min-h-[220px] overflow-hidden rounded-2xl bg-neutral-800">
              <ShimmerImage
                src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=800&q=80"
                alt="People gathering at an event"
                className="transition-transform duration-700 ease-out group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

              <span className="absolute bottom-4 left-4 z-10 text-xs font-medium text-white">
                Community Spaces
              </span>
            </div>

            {/* Community Visual */}
            <div className="group relative min-h-[220px] overflow-hidden rounded-2xl bg-neutral-800">
              <ShimmerImage
                src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80"
                alt="Friends enjoying time together"
                className="transition-transform duration-700 ease-out group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

              <span className="absolute bottom-4 left-4 z-10 text-xs font-medium text-white">
                Shared Moments
              </span>
            </div>

            {/* Creative Work Card */}
            <div className="group col-span-2 flex min-h-[220px] flex-col justify-between rounded-2xl bg-neutral-950 p-6 text-white transition-all duration-300 hover:-translate-y-1 hover:bg-neutral-900 sm:p-8">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.2em] text-neutral-500">
                  01 / Creativity
                </span>

                <ArrowUpRight
                  size={20}
                  className="text-neutral-500 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </div>

              <div>
                <h3 className="text-2xl font-semibold tracking-tight">
                  Design & Visual Play.
                </h3>

                <p className="mt-2 max-w-sm text-sm leading-relaxed text-neutral-400">
                  From layouts to little details—where ideas turn into
                  something you can see.
                </p>
              </div>
            </div>

            {/* Exploration Visual */}
            <div className="group relative min-h-[220px] overflow-hidden rounded-2xl bg-neutral-800">
              <ShimmerImage
                src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=800&q=80"
                alt="Scenic landscape view"
                className="transition-transform duration-700 ease-out group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

              <span className="absolute bottom-4 left-4 z-10 text-xs font-medium text-white">
                New Places
              </span>
            </div>

            {/* Community Card */}
            <div className="group col-span-2 flex min-h-[220px] flex-col justify-between rounded-2xl bg-neutral-950 p-6 text-white transition-all duration-300 hover:-translate-y-1 hover:bg-neutral-900 sm:p-8">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.2em] text-neutral-500">
                  02 / Connection
                </span>

                <ArrowUpRight
                  size={20}
                  className="text-neutral-500 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </div>

              <div>
                <h3 className="text-2xl font-semibold tracking-tight">
                  People & Communities.
                </h3>

                <p className="mt-2 max-w-sm text-sm leading-relaxed text-neutral-400">
                  Growing through teams, conversations, and
                  the stories we build together.
                </p>
              </div>
            </div>

            {/* Exploration Card */}
            <div className="group col-span-2 flex min-h-[220px] flex-col justify-between rounded-2xl bg-neutral-950 p-6 text-white transition-all duration-300 hover:-translate-y-1 hover:bg-neutral-900 sm:p-8">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.2em] text-neutral-500">
                  03 / Curiosity
                </span>

                <ArrowUpRight
                  size={20}
                  className="text-neutral-500 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </div>

              <div>
                <h3 className="text-2xl font-semibold tracking-tight">
                  Always Learning.
                </h3>

                <p className="mt-2 max-w-sm text-sm leading-relaxed text-neutral-400">
                  Chasing new interests, picking up skills, and
                  enjoying the process along the way.
                </p>
              </div>
            </div>

            {/* Collaboration Visual */}
            <div className="group relative col-span-2 min-h-[220px] overflow-hidden rounded-2xl bg-neutral-800">
              <ShimmerImage
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80"
                alt="Team collaborating together"
                className="transition-transform duration-700 ease-out group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

              <span className="absolute bottom-4 left-4 z-10 text-xs font-medium text-white">
                Collaboration
              </span>
            </div>

          </div>
        </div>
      </Container>
    </section>
  );
}
