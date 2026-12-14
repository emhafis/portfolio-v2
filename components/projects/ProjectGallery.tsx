"use client";

import { useState } from "react";

import { ShimmerImage } from "@/components/ui/shimmer-image";

type ProjectGalleryProps = {
  images: string[];
  title: string;
};

export function ProjectGallery({
  images,
  title,
}: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!images || images.length === 0) {
    return (
      <div className="flex aspect-[16/9] items-center justify-center rounded-xl border bg-neutral-100 text-sm text-neutral-400 dark:bg-neutral-900">
        No project images available.
      </div>
    );
  }

  const activeImage = images[activeIndex];

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
      {/* MAIN IMAGE */}
      <div className="md:col-span-3">
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl shadow-sm dark:bg-neutral-900">
          <ShimmerImage
            key={activeImage}
            src={activeImage}
            alt={`${title} - Preview ${activeIndex + 1}`}
            className="object-cover object-center transition-opacity duration-300"
          />
        </div>
      </div>

      {/* THUMBNAILS */}
      {images.length > 1 && (
        <div className="md:col-span-1">
          <div
            className="
              flex gap-3 overflow-x-auto pb-2
              md:max-h-[450px] md:flex-col
              md:overflow-x-hidden md:overflow-y-auto
              scrollbar-thin
              scrollbar-thumb-neutral-300
              dark:scrollbar-thumb-neutral-700
            "
          >
            {images.map((image, index) => (
              <button
                key={`${image}-${index}`}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`View image ${index + 1}`}
                aria-pressed={activeIndex === index}
                className={`
                  relative aspect-[16/10] h-20 w-32 shrink-0
                  overflow-hidden rounded-md border-2
                  bg-neutral-100 transition-all
                  hover:opacity-90 dark:bg-neutral-900
                  ${
                    activeIndex === index
                      ? "border-black opacity-100 ring-2 ring-black/10 dark:border-white dark:ring-white/20"
                      : "border-transparent opacity-60"
                  }
                `}
              >
                <ShimmerImage
                  src={image}
                  alt={`${title} thumbnail ${index + 1}`}
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}