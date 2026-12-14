
import { ShimmerImage } from "@/components/ui/shimmer-image";

interface ProjectCardProps {
  title: string;
  category: string;
  description: string;
  image: string;
  technologies: string[];
  href?: string;
}

export function ProjectCard({
  title,
  category,
  description,
  image,
  technologies,
  href,
}: ProjectCardProps) {
  return (
    <article className="group">
      <a
        href={href ?? "#"}
        className="block"
        aria-label={`View ${title} project`}
      >
        {/* Thumbnail */}
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-neutral-100 dark:bg-neutral-900">
          <ShimmerImage
            src={image}
            alt={title}
            className="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        </div>

        {/* Content */}
        <div className="mt-5">
          <p className="text-xs font-medium uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
            {category}
          </p>

          <div className="mt-2 flex items-center justify-between gap-3">
            <h3 className="text-xl font-semibold tracking-tight">
              {title}
            </h3>
          </div>

          <p className="mt-2 max-w-lg text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
            {description}
          </p>

          {/* Technologies */}
          <div className="mt-4 flex flex-wrap gap-2">
            {technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-full border border-neutral-200 px-3 py-1 text-xs text-neutral-600 dark:border-neutral-800 dark:text-neutral-400"
              >
                {technology}
              </span>
            ))}
          </div>
        </div>
      </a>
    </article>
  );
}
