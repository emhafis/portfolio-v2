
"use client";

import { useState } from "react";
import Image from "next/image";

interface ShimmerImageProps {
  src: string;
  alt: string;
  className?: string;
  onError?: () => void;
}

export function ShimmerImage({
  src,
  alt,
  className = "",
  onError,
}: ShimmerImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  return (
    <div className="absolute inset-0 overflow-hidden rounded-xl bg-neutral-200 dark:bg-neutral-800">
      {/* Shimmer Placeholder */}
      {!isLoaded && (
        <div className="absolute inset-0 overflow-hidden">
          <div className="h-full w-full animate-pulse bg-neutral-200 dark:bg-neutral-800" />

          <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/40 to-transparent dark:via-white/10" />
        </div>
      )}

      {/* Image */}
      {!hasError && (
        <Image
          src={src}
          alt={alt}
          fill
          className={`${className} object-cover transition-opacity duration-500 ${
            isLoaded ? "opacity-100" : "opacity-0"
          }`}
          onLoad={() => setIsLoaded(true)}
          onError={() => {
            setHasError(true);
            onError?.();
          }}
        />
      )}
    </div>
  );
}
