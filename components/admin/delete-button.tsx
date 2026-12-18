"use client";

import type { FormEvent } from "react";
import { Loader2, Trash2 } from "lucide-react";
import { useFormStatus } from "react-dom";

type DeleteButtonProps = {
  action: (formData: FormData) => Promise<void>;
  id: number | string;
  fieldName?: string;
  confirmMessage: string;
  label?: string;
};

function SubmitDeleteButton({ label }: { label?: string }) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      title="Hapus"
      className="inline-flex h-8 items-center justify-center gap-1.5 rounded-lg px-2 text-xs font-medium text-neutral-500 transition-colors hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-50 dark:text-neutral-400 dark:hover:bg-red-950/40 dark:hover:text-red-300"
    >
      {pending ? (
        <Loader2 size={14} className="animate-spin" />
      ) : (
        <Trash2 size={14} />
      )}
      {label && <span>{pending ? "Menghapus..." : label}</span>}
    </button>
  );
}

export function DeleteButton({
  action,
  id,
  fieldName = "id",
  confirmMessage,
  label,
}: DeleteButtonProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    if (!window.confirm(confirmMessage)) {
      event.preventDefault();
    }
  };

  return (
    <form action={action} onSubmit={handleSubmit} className="inline-flex">
      <input type="hidden" name={fieldName} value={id} />
      <SubmitDeleteButton label={label} />
    </form>
  );
}
