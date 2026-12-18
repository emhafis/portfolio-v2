import type { ReactNode } from "react";

export const inputClassName =
  "w-full rounded-lg border border-neutral-200 bg-white px-3.5 py-2.5 text-sm text-neutral-900 outline-none transition-colors placeholder:text-neutral-400 focus:border-neutral-900 focus:ring-2 focus:ring-neutral-900/10 disabled:cursor-not-allowed disabled:opacity-60 dark:border-neutral-800 dark:bg-neutral-900 dark:text-white dark:placeholder:text-neutral-500 dark:focus:border-neutral-400 dark:focus:ring-white/10";

export const textareaClassName = `${inputClassName} min-h-28 resize-y leading-relaxed`;

export const selectClassName = `${inputClassName} appearance-none`;

export const fileInputClassName =
  "block w-full cursor-pointer rounded-lg border border-dashed border-neutral-300 bg-neutral-50 px-3.5 py-2.5 text-sm text-neutral-600 transition-colors file:mr-3 file:cursor-pointer file:rounded-md file:border-0 file:bg-neutral-900 file:px-3 file:py-1.5 file:text-xs file:font-medium file:text-white hover:bg-neutral-100 disabled:cursor-not-allowed disabled:opacity-60 dark:border-neutral-700 dark:bg-neutral-900/60 dark:text-neutral-400 dark:file:bg-white dark:file:text-neutral-900 dark:hover:bg-neutral-900";

export const primaryButtonClassName =
  "inline-flex items-center justify-center gap-2 rounded-lg bg-neutral-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200";

export const secondaryButtonClassName =
  "inline-flex items-center justify-center gap-2 rounded-lg border border-neutral-200 bg-white px-4 py-2.5 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-100 disabled:cursor-not-allowed disabled:opacity-60 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300 dark:hover:bg-neutral-900";

export const labelClassName =
  "flex items-center gap-1 text-sm font-medium text-neutral-700 dark:text-neutral-300";

export const hintClassName = "text-xs leading-relaxed text-neutral-500 dark:text-neutral-400";

type FieldProps = {
  label: string;
  htmlFor: string;
  error?: string;
  hint?: string;
  required?: boolean;
  children: ReactNode;
  className?: string;
};

export function Field({
  label,
  htmlFor,
  error,
  hint,
  required = false,
  children,
  className = "",
}: FieldProps) {
  return (
    <div className={`space-y-2 ${className}`}>
      <label htmlFor={htmlFor} className={labelClassName}>
        {label}
        {required && <span className="text-red-500">*</span>}
      </label>

      {children}

      {hint && !error && <p className={hintClassName}>{hint}</p>}

      {error && (
        <p role="alert" className="text-xs text-red-600 dark:text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}

type CheckboxFieldProps = {
  id: string;
  name: string;
  label: string;
  hint?: string;
  defaultChecked?: boolean;
  disabled?: boolean;
};

export function CheckboxField({
  id,
  name,
  label,
  hint,
  defaultChecked = false,
  disabled = false,
}: CheckboxFieldProps) {
  return (
    <label
      htmlFor={id}
      className="flex cursor-pointer items-start gap-3 rounded-lg border border-neutral-200 bg-white px-3.5 py-3 transition-colors hover:bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-950 dark:hover:bg-neutral-900/60"
    >
      <input
        id={id}
        name={name}
        type="checkbox"
        defaultChecked={defaultChecked}
        disabled={disabled}
        className="mt-0.5 h-4 w-4 shrink-0 rounded border-neutral-300 text-neutral-900 accent-neutral-900 disabled:cursor-not-allowed dark:border-neutral-600 dark:accent-white"
      />

      <span>
        <span className="block text-sm font-medium text-neutral-800 dark:text-neutral-200">
          {label}
        </span>
        {hint && (
          <span className="mt-0.5 block text-xs leading-relaxed text-neutral-500 dark:text-neutral-400">
            {hint}
          </span>
        )}
      </span>
    </label>
  );
}

type FormAlertProps = {
  error?: string;
  success?: string;
};

export function FormAlert({ error, success }: FormAlertProps) {
  if (!error && !success) {
    return null;
  }

  return (
    <div
      role="alert"
      className={`rounded-lg border px-3.5 py-3 text-sm ${
        error
          ? "border-red-200 bg-red-50 text-red-700 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-300"
          : "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900/50 dark:bg-emerald-950/40 dark:text-emerald-300"
      }`}
    >
      {error ?? success}
    </div>
  );
}
