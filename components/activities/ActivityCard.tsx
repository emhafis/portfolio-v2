import Link from "next/link";

import type { Activity } from "@/types/activity";
import { ShimmerImage } from "@/components/ui/shimmer-image";

type ActivityCardProps = {
  activity: Activity;
};

export function ActivityCard({ activity }: ActivityCardProps) {
  return (
    <Link
      href={`/activities/${activity.slug}`}
      className="group block"
    >
      {/* ACTIVITY IMAGE */}
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-neutral-100 dark:bg-neutral-900">
        <ShimmerImage
          src={activity.thumbnail}
          alt={activity.title}
          className="transition-transform duration-500 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/5" />
      </div>

      {/* ACTIVITY INFO */}
      <div className="mt-4 space-y-2">
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-medium uppercase tracking-wider text-neutral-500">
            {activity.category}
          </span>

          <span className="text-xs text-neutral-400">
            {activity.year}
          </span>
        </div>

        <div className="flex items-center justify-between gap-3">
          <h3 className="text-lg font-semibold tracking-tight transition-colors group-hover:text-neutral-500">
            {activity.title}
          </h3>
        </div>

        <p className="line-clamp-2 text-sm leading-relaxed text-neutral-500">
          {activity.description}
        </p>

        <p className="pt-1 text-xs text-neutral-400">
          {activity.organization}
        </p>
      </div>
    </Link>
  );
}