import type { ReactNode } from "react";
import Link from "next/link";
import { Loader2 } from "lucide-react";

import {
  primaryButtonClassName,
  secondaryButtonClassName,
} from "@/components/admin/form-field";

type FormSectionProps = {
  title: string;
  description?: string;
  children: ReactNode;
};

export function FormSection({
  title,
  description,
  children,
}: FormSectionProps) {
  return (
    <section className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] dark:border-neutral-800 dark:bg-neutral-950 sm:p-6">
      <div>
        <h2 className="text-sm font-semibold">{title}</h2>
        {description && (
          <p className="mt-1 text-xs leading-relaxed text-neutral-500 dark:text-neutral-400">
            {description}
          </p>
        )}
      </div>

      <div className="mt-5">{children}</div>
    </section>
  );
}

type FormFooterProps = {
  cancelHref: string;
  isPending: boolean;
  submitLabel: string;
  pendingLabel?: string;
};

export function FormFooter({
  cancelHref,
  isPending,
  submitLabel,
  pendingLabel = "Menyimpan...",
}: FormFooterProps) {
  return (
    <div className="flex flex-col-reverse gap-3 border-t border-neutral-200 pt-5 dark:border-neutral-800 sm:flex-row sm:items-center sm:justify-end">
      <Link href={cancelHref} className={secondaryButtonClassName}>
        Batal
      </Link>
      <button
        type="submit"
        disabled={isPending}
        className={primaryButtonClassName}
      >
        {isPending && <Loader2 size={15} className="animate-spin" />}
        {isPending ? pendingLabel : submitLabel}
      </button>
    </div>
  );
}
