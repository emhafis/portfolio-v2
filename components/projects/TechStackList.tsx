import { ShimmerImage } from "@/components/ui/shimmer-image";
import type { TechStack } from "@/types/tech-stack";

type TechStackListProps = {
  items: TechStack[];
};

export function TechStackList({ items }: TechStackListProps) {
  return (
    <div className="flex flex-wrap gap-3">
      {items.map((tech) => (
        <div
          key={tech.slug}
          title={tech.name}
          className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 transition-colors hover:bg-neutral-50 dark:hover:bg-neutral-900"
        >
          <div className="relative flex h-5 w-5 shrink-0 items-center justify-center overflow-hidden rounded-sm bg-neutral-100 text-[9px] font-semibold text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300">
            <ShimmerImage
              src={tech.icon}
              alt={`${tech.name} icon`}
              className="object-contain"
            />
          </div>

          <span className="text-xs font-medium text-neutral-600 dark:text-neutral-300">
            {tech.name}
          </span>
        </div>
      ))}
    </div>
  );
}
