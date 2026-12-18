type TogglePublishedFormProps = {
  id: number;
  published: boolean;
  action: (formData: FormData) => Promise<void>;
};

export function TogglePublishedForm({
  id,
  published,
  action,
}: TogglePublishedFormProps) {
  return (
    <form action={action}>
      <input type="hidden" name="id" value={id} />
      <button
        type="submit"
        title={
          published ? "Klik untuk jadikan draft" : "Klik untuk publish"
        }
        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors ${
          published
            ? "bg-emerald-50 text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-950/50 dark:text-emerald-300 dark:hover:bg-emerald-950"
            : "bg-neutral-100 text-neutral-500 hover:bg-neutral-200 dark:bg-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800"
        }`}
      >
        <span
          className={`h-1.5 w-1.5 rounded-full ${
            published ? "bg-emerald-500" : "bg-neutral-400"
          }`}
        />
        {published ? "Published" : "Draft"}
      </button>
    </form>
  );
}
