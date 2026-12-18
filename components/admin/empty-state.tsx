import Link from "next/link";
import { Plus, type LucideIcon } from "lucide-react";

import { primaryButtonClassName } from "@/components/admin/form-field";

type EmptyStateProps = {
  icon: LucideIcon;
  title: string;
  description: string;
  actionHref: string;
  actionLabel: string;
};

export function EmptyState({
  icon: Icon,
  title,
  description,
  actionHref,
  actionLabel,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-neutral-300 bg-white px-6 py-16 text-center dark:border-neutral-800 dark:bg-neutral-950">
      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-neutral-100 text-neutral-500 dark:bg-neutral-900 dark:text-neutral-400">
        <Icon size={20} />
      </span>
      <h2 className="mt-4 text-sm font-semibold">{title}</h2>
      <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
        {description}
      </p>
      <Link href={actionHref} className={`${primaryButtonClassName} mt-5`}>
        <Plus size={15} />
        {actionLabel}
      </Link>
    </div>
  );
}
