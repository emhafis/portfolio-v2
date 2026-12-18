"use client";

import { useActionState, useState } from "react";
import Image from "next/image";
import { FileText, Plus, Trash2 } from "lucide-react";

import {
  Field,
  FormAlert,
  fileInputClassName,
  inputClassName,
  secondaryButtonClassName,
  selectClassName,
  textareaClassName,
} from "@/components/admin/form-field";
import { FormFooter, FormSection } from "@/components/admin/form-section";
import { saveSiteSettingsAction } from "@/lib/actions/site-settings";
import type { SiteSettings, SocialIcon } from "@/types/site-settings";

type SiteSettingsFormProps = {
  settings: SiteSettings;
};

type SocialRow = SiteSettings["socialLinks"][number] & {
  rowId: number;
};

const ICON_OPTIONS: Array<{ value: SocialIcon; label: string }> = [
  { value: "github", label: "GitHub" },
  { value: "linkedin", label: "LinkedIn" },
  { value: "instagram", label: "Instagram" },
  { value: "email", label: "Email" },
];

export function SiteSettingsForm({ settings }: SiteSettingsFormProps) {
  const [state, formAction, isPending] = useActionState(
    saveSiteSettingsAction,
    {},
  );
  const errors = state.fieldErrors ?? {};
  const [socialRows, setSocialRows] = useState<SocialRow[]>(() =>
    settings.socialLinks.map((link, index) => ({ ...link, rowId: index })),
  );
  const [nextRowId, setNextRowId] = useState(settings.socialLinks.length);

  const addSocialRow = () => {
    setSocialRows((current) => [
      ...current,
      {
        rowId: nextRowId,
        label: "",
        username: "",
        url: "",
        icon: "github",
      },
    ]);
    setNextRowId((current) => current + 1);
  };

  const removeSocialRow = (rowId: number) => {
    setSocialRows((current) => current.filter((row) => row.rowId !== rowId));
  };

  return (
    <form action={formAction} encType="multipart/form-data" className="space-y-6">
      <FormAlert error={state.error} success={state.success} />

      <FormSection
        title="Profil"
        description="Informasi utama yang muncul di Hero, About, dan halaman kontak."
      >
        <div className="grid gap-5 md:grid-cols-2">
          <Field label="Nama" htmlFor="name" required error={errors.name}>
            <input
              id="name"
              name="name"
              type="text"
              required
              maxLength={120}
              defaultValue={settings.profile.name}
              className={inputClassName}
            />
          </Field>

          <Field label="Role" htmlFor="role" required error={errors.role}>
            <input
              id="role"
              name="role"
              type="text"
              required
              maxLength={160}
              defaultValue={settings.profile.role}
              className={inputClassName}
            />
          </Field>

          <Field
            label="Email kontak"
            htmlFor="email"
            required
            error={errors.email}
          >
            <input
              id="email"
              name="email"
              type="email"
              required
              defaultValue={settings.contact.email}
              className={inputClassName}
            />
          </Field>

          <Field
            label="Bio"
            htmlFor="bio"
            required
            error={errors.bio}
            className="md:col-span-2"
          >
            <textarea
              id="bio"
              name="bio"
              required
              maxLength={2000}
              defaultValue={settings.profile.bio}
              className={textareaClassName}
            />
          </Field>
        </div>
      </FormSection>

      <FormSection
        title="Fokus Saat Ini"
        description="Satu fokus per baris. Ditampilkan sebagai daftar pada bagian About."
      >
        <Field
          label="Current focus"
          htmlFor="currentFocus"
          error={errors.currentFocus}
          hint="Contoh: Frontend, Backend (Laravel), UI Design."
        >
          <textarea
            id="currentFocus"
            name="currentFocus"
            defaultValue={settings.currentFocus.join("\n")}
            className={textareaClassName}
          />
        </Field>
      </FormSection>

      <FormSection
        title="Media & CV"
        description="Gunakan path lokal yang sudah ada di folder public, atau unggah file baru."
      >
        <div className="space-y-8">
          <div className="grid gap-5 md:grid-cols-2">
            <div>
              {settings.profile.profileImage && (
                <div className="mb-3">
                  <p className="mb-2 text-xs font-medium text-neutral-500 dark:text-neutral-400">
                    Foto profil saat ini
                  </p>
                  <div className="relative h-28 w-24 overflow-hidden rounded-xl border border-neutral-200 bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900">
                    <Image
                      src={settings.profile.profileImage}
                      alt={settings.profile.name}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </div>
                </div>
              )}

              <Field
                label="Path foto profil"
                htmlFor="profileImagePath"
                error={errors.profileImagePath}
                hint="Wajib jika tidak mengunggah file baru."
              >
                <input
                  id="profileImagePath"
                  name="profileImagePath"
                  type="text"
                  defaultValue={settings.profile.profileImage}
                  className={inputClassName}
                  placeholder="/profile.jpg"
                />
              </Field>
            </div>

            <Field
              label="Unggah foto profil baru"
              htmlFor="profileImage"
              hint="JPG, PNG, WEBP, atau GIF. Maksimal 5MB."
              className="md:self-end"
            >
              <input
                id="profileImage"
                name="profileImage"
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                className={fileInputClassName}
              />
            </Field>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div>
              {settings.profile.cartoonImage && (
                <div className="mb-3">
                  <p className="mb-2 text-xs font-medium text-neutral-500 dark:text-neutral-400">
                    Foto kartun saat ini
                  </p>
                  <div className="relative h-28 w-24 overflow-hidden rounded-xl border border-neutral-200 bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900">
                    <Image
                      src={settings.profile.cartoonImage}
                      alt={`${settings.profile.name} cartoon`}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </div>
                </div>
              )}

              <Field
                label="Path foto kartun"
                htmlFor="cartoonImagePath"
                error={errors.cartoonImagePath}
                hint="Opsional."
              >
                <input
                  id="cartoonImagePath"
                  name="cartoonImagePath"
                  type="text"
                  defaultValue={settings.profile.cartoonImage}
                  className={inputClassName}
                  placeholder="/profile-cartoon.png"
                />
              </Field>
            </div>

            <Field
              label="Unggah foto kartun baru"
              htmlFor="cartoonImage"
              hint="JPG, PNG, WEBP, atau GIF. Maksimal 5MB."
              className="md:self-end"
            >
              <input
                id="cartoonImage"
                name="cartoonImage"
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                className={fileInputClassName}
              />
            </Field>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div>
              {settings.profile.cvUrl && (
                <a
                  href={settings.profile.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mb-3 inline-flex items-center gap-2 rounded-lg border border-neutral-200 px-3.5 py-2 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-50 dark:border-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-900"
                >
                  <FileText size={15} />
                  Buka CV saat ini
                </a>
              )}

              <Field
                label="Path CV"
                htmlFor="cvUrlPath"
                error={errors.cvUrlPath}
                hint="Opsional. Path lokal PDF yang diawali /."
              >
                <input
                  id="cvUrlPath"
                  name="cvUrlPath"
                  type="text"
                  defaultValue={settings.profile.cvUrl}
                  className={inputClassName}
                  placeholder="/CV-Muhammad-Hafidz.pdf"
                />
              </Field>
            </div>

            <Field
              label="Unggah PDF CV baru"
              htmlFor="cvFile"
              hint="Hanya PDF. Maksimal 10MB."
              className="md:self-end"
            >
              <input
                id="cvFile"
                name="cvFile"
                type="file"
                accept="application/pdf"
                className={fileInputClassName}
              />
            </Field>
          </div>
        </div>
      </FormSection>

      <FormSection
        title="Social Links"
        description="Tautan sosial yang tampil di Hero, Footer, dan halaman kontak."
      >
        <div className="space-y-4">
          {socialRows.length === 0 && (
            <p className="rounded-lg border border-dashed border-neutral-200 px-4 py-6 text-center text-sm text-neutral-500 dark:border-neutral-800 dark:text-neutral-400">
              Belum ada social link.
            </p>
          )}

          {socialRows.map((row, index) => (
            <div
              key={row.rowId}
              className="rounded-xl border border-neutral-200 bg-neutral-50/60 p-4 dark:border-neutral-800 dark:bg-neutral-900/40"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                  Link {index + 1}
                </p>
                <button
                  type="button"
                  onClick={() => removeSocialRow(row.rowId)}
                  className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-medium text-red-600 transition-colors hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/40"
                >
                  <Trash2 size={13} />
                  Hapus
                </button>
              </div>

              <div className="mt-3 grid gap-4 sm:grid-cols-2">
                <Field
                  label="Label"
                  htmlFor={`social-label-${row.rowId}`}
                >
                  <input
                    id={`social-label-${row.rowId}`}
                    name="socialLabel"
                    type="text"
                    maxLength={80}
                    defaultValue={row.label}
                    className={inputClassName}
                    placeholder="GitHub"
                  />
                </Field>

                <Field
                  label="Username"
                  htmlFor={`social-username-${row.rowId}`}
                >
                  <input
                    id={`social-username-${row.rowId}`}
                    name="socialUsername"
                    type="text"
                    maxLength={80}
                    defaultValue={row.username}
                    className={inputClassName}
                    placeholder="emhafis"
                  />
                </Field>

                <Field
                  label="URL"
                  htmlFor={`social-url-${row.rowId}`}
                  className="sm:col-span-2"
                >
                  <input
                    id={`social-url-${row.rowId}`}
                    name="socialUrl"
                    type="text"
                    defaultValue={row.url}
                    className={inputClassName}
                    placeholder="https://github.com/emhafis"
                  />
                </Field>

                <Field label="Ikon" htmlFor={`social-icon-${row.rowId}`}>
                  <select
                    id={`social-icon-${row.rowId}`}
                    name="socialIcon"
                    defaultValue={row.icon}
                    className={selectClassName}
                  >
                    {ICON_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>
            </div>
          ))}

          {errors.socialLinks && (
            <p role="alert" className="text-xs text-red-600 dark:text-red-400">
              {errors.socialLinks}
            </p>
          )}

          <button
            type="button"
            onClick={addSocialRow}
            className={secondaryButtonClassName}
          >
            <Plus size={15} />
            Tambah Social Link
          </button>
        </div>
      </FormSection>

      <FormFooter
        cancelHref="/admin"
        isPending={isPending}
        submitLabel="Simpan Pengaturan"
      />
    </form>
  );
}
