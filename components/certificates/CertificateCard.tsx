"use client";

import { useState } from "react";
import { ShimmerImage } from "@/components/ui/shimmer-image";
import type { Certificate } from "@/types/certificate";
import { FileText } from "lucide-react";

type CertificateCardProps = {
  certificate: Certificate;
  onClick?: (certificate: Certificate) => void;
};

export function CertificateCard({
  certificate,
  onClick,
}: CertificateCardProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <button
      type="button"
      onClick={() => onClick?.(certificate)}
      className="group w-full text-left"
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-neutral-200 bg-neutral-100 transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-lg dark:border-neutral-800 dark:bg-neutral-900">
        {certificate.type === "image" && !imageError ? (
          <ShimmerImage
            src={certificate.image}
            alt={certificate.title}
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-3">
            <FileText
              size={36}
              className="text-neutral-400 dark:text-neutral-500"
            />
            <span className="text-xs font-medium text-neutral-500">
              PDF Certificate
            </span>
          </div>
        )}
      </div>

      <h3 className="mt-3 line-clamp-2 text-sm font-medium text-neutral-900 transition-colors group-hover:text-neutral-500 dark:text-white dark:group-hover:text-neutral-300">
        {certificate.title}
      </h3>
    </button>
  );
}
