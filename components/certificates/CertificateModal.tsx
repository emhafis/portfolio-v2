"use client";

import { useEffect } from "react";
import { X } from "lucide-react";

import { ShimmerImage } from "@/components/ui/shimmer-image";
import type { Certificate } from "@/types/certificate";

type CertificateModalProps = {
  certificate: Certificate | null;
  onClose: () => void;
};

export function CertificateModal({
  certificate,
  onClose,
}: CertificateModalProps) {
  useEffect(() => {
    if (!certificate) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [certificate, onClose]);

  if (!certificate) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="certificate-title"
        className="relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-2xl dark:border-neutral-800 dark:bg-neutral-950 md:flex-row"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close preview"
          className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-neutral-700 shadow-sm transition-colors hover:bg-neutral-100 dark:bg-neutral-900/90 dark:text-white dark:hover:bg-neutral-800"
        >
          <X size={18} />
        </button>

        {/* Certificate Preview */}
        <div className="flex min-h-[280px] flex-1 items-center justify-center overflow-hidden bg-neutral-100 dark:bg-neutral-900 md:min-h-[560px]">
          {certificate.type === "pdf" ? (
            <iframe
              src={`${certificate.image}#toolbar=1&navpanes=0`}
              title={certificate.title}
              className="h-full min-h-[400px] w-full md:min-h-[560px]"
            />
          ) : (
            <div className="relative h-full min-h-[280px] w-full md:min-h-[560px]">
              <ShimmerImage
                src={certificate.image}
                alt={certificate.title}
                className="object-contain"
              />
            </div>
          )}
        </div>

        {/* Certificate Information */}
        <div className="flex w-full shrink-0 flex-col justify-center border-t border-neutral-200 p-6 dark:border-neutral-800 md:w-[320px] md:border-l md:border-t-0 md:p-8">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400">
            Certificate
          </p>

          <h2
            id="certificate-title"
            className="mt-3 text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white"
          >
            {certificate.title}
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
            {certificate.description}
          </p>
        </div>
      </div>
    </div>
  );
}
