import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Award,
  Check,
  Circle,
  Clock,
  Cpu,
  ExternalLink,
  FileText,
  FolderKanban,
  ImageIcon,
  Milestone,
  Plus,
  Settings,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

import { getActivities } from "@/lib/data/activities";
import { getCertificates } from "@/lib/data/certificates";
import { getJourney } from "@/lib/data/journey";
import { getProjects } from "@/lib/data/projects";
import { getSiteSettings } from "@/lib/data/site-settings";
import { getTechStack } from "@/lib/data/tech-stack";

export const instant = false;

export const metadata: Metadata = {
  title: "Dashboard | Admin CMS",
  description: "Overview konten portfolio.",
};

type StatCardProps = {
  label: string;
  value: number;
  description: string;
  href: string;
  icon: LucideIcon;
  published?: number;
  children?: ReactNode;
};

function StatCard({
  label,
  value,
  description,
  href,
  icon: Icon,
  published,
  children,
}: StatCardProps) {
  const percentage =
    published !== undefined && value > 0
      ? Math.round((published / value) * 100)
      : null;

  return (
    <Link
      href={href}
      className="group rounded-2xl border border-neutral-200 bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-all hover:-translate-y-0.5 hover:border-neutral-300 hover:shadow-md dark:border-neutral-800 dark:bg-neutral-950 dark:hover:border-neutral-700"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-500 dark:text-neutral-400">
            {label}
          </p>
          <p className="mt-2 text-4xl font-semibold tracking-tight">{value}</p>
        </div>

        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-neutral-100 text-neutral-700 transition-colors group-hover:bg-neutral-900 group-hover:text-white dark:bg-neutral-900 dark:text-neutral-300 dark:group-hover:bg-white dark:group-hover:text-neutral-900">
          <Icon size={18} />
        </span>
      </div>

      <p className="mt-3 text-xs text-neutral-500 dark:text-neutral-400">
        {description}
      </p>

      {percentage !== null ? (
        <div className="mt-4">
          <div className="h-1.5 overflow-hidden rounded-full bg-neutral-100 dark:bg-neutral-900">
            <div
              className="h-full rounded-full bg-neutral-900 transition-all dark:bg-white"
              style={{ width: `${percentage}%` }}
            />
          </div>
          <p className="mt-1.5 text-[11px] text-neutral-400">
            {published} dari {value} published ({percentage}%)
          </p>
        </div>
      ) : (
        children
      )}
    </Link>
  );
}

type PublicationRowProps = {
  label: string;
  published: number;
  total: number;
};

function PublicationRow({ label, published, total }: PublicationRowProps) {
  const percentage = total > 0 ? Math.round((published / total) * 100) : 0;
  const draft = total - published;

  return (
    <div>
      <div className="flex items-center justify-between gap-3 text-sm">
        <span className="font-medium">{label}</span>
        <span className="text-xs text-neutral-500 dark:text-neutral-400">
          {published}/{total} published
          {draft > 0 ? ` · ${draft} draft` : ""}
        </span>
      </div>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-neutral-100 dark:bg-neutral-900">
        <div
          className="h-full rounded-full bg-neutral-900 transition-all dark:bg-white"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

export default async function AdminDashboardPage() {
  const [
    projects,
    certificates,
    activities,
    techStack,
    journey,
    siteSettings,
  ] = await Promise.all([
    getProjects(),
    getCertificates(),
    getActivities(),
    getTechStack(),
    getJourney(),
    getSiteSettings(),
  ]);

  const publishedProjects = projects.filter((item) => item.published);
  const featuredProjects = projects.filter(
    (item) => item.published && item.featured,
  );
  const publishedCertificates = certificates.filter((item) => item.published);
  const pdfCertificates = certificates.filter((item) => item.type === "pdf");
  const publishedActivities = activities.filter((item) => item.published);
  const publishedJourney = journey.filter((item) => item.published);

  const recentProjects = [...projects]
    .sort((a, b) => b.id - a.id)
    .slice(0, 4);
  const recentActivities = [...activities]
    .sort((a, b) => b.id - a.id)
    .slice(0, 3);
  const recentCertificates = [...certificates]
    .sort((a, b) => b.id - a.id)
    .slice(0, 3);

  const totalContent =
    projects.length + certificates.length + activities.length + journey.length;
  const totalPublished =
    publishedProjects.length +
    publishedCertificates.length +
    publishedActivities.length +
    publishedJourney.length;
  const totalDrafts = totalContent - totalPublished;
  const overallPublishedPercentage =
    totalContent > 0 ? Math.round((totalPublished / totalContent) * 100) : 0;

  const completenessItems = [
    {
      label: "Nama dan role",
      complete: Boolean(siteSettings.profile.name && siteSettings.profile.role),
    },
    {
      label: "Bio profil",
      complete: Boolean(siteSettings.profile.bio),
    },
    {
      label: "Foto profil",
      complete: Boolean(siteSettings.profile.profileImage),
    },
    {
      label: "CV",
      complete: Boolean(siteSettings.profile.cvUrl),
    },
    {
      label: "Fokus saat ini",
      complete: siteSettings.currentFocus.length > 0,
    },
    {
      label: "Email kontak",
      complete: Boolean(siteSettings.contact.email),
    },
    {
      label: "Social links",
      complete: siteSettings.socialLinks.length > 0,
    },
  ];
  const completedItems = completenessItems.filter(
    (item) => item.complete,
  ).length;
  const completenessPercentage = Math.round(
    (completedItems / completenessItems.length) * 100,
  );

  const quickActions = [
    {
      label: "Project baru",
      description: "Tambah karya ke portfolio",
      href: "/admin/projects/new",
      icon: FolderKanban,
    },
    {
      label: "Sertifikat baru",
      description: "Unggah sertifikat pencapaian",
      href: "/admin/certificates/new",
      icon: Award,
    },
    {
      label: "Aktivitas baru",
      description: "Catat pengalaman organisasi",
      href: "/admin/activities/new",
      icon: Activity,
    },
    {
      label: "Pengaturan situs",
      description: "Profil, fokus, dan kontak",
      href: "/admin/settings",
      icon: Settings,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-neutral-500 dark:text-neutral-400">
            Overview
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">
            Dashboard
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
            Ringkasan konten, status publikasi, dan kelengkapan website
            portfolio.
          </p>
        </div>

        <Link
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-fit items-center gap-2 rounded-lg border border-neutral-200 bg-white px-3.5 py-2 text-sm font-medium text-neutral-700 shadow-sm transition-colors hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300 dark:hover:bg-neutral-900"
        >
          Lihat Website
          <ExternalLink size={15} />
        </Link>
      </div>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Projects"
          value={projects.length}
          published={publishedProjects.length}
          description={`${featuredProjects.length} project unggulan di halaman utama`}
          href="/admin/projects"
          icon={FolderKanban}
        />
        <StatCard
          label="Certificates"
          value={certificates.length}
          published={publishedCertificates.length}
          description={`${pdfCertificates.length} PDF · ${
            certificates.length - pdfCertificates.length
          } gambar`}
          href="/admin/certificates"
          icon={Award}
        />
        <StatCard
          label="Activities"
          value={activities.length}
          published={publishedActivities.length}
          description={`${activities.length - publishedActivities.length} aktivitas masih draft`}
          href="/admin/activities"
          icon={Activity}
        />
        <StatCard
          label="Tech Stack"
          value={techStack.length}
          description="Teknologi dan tools yang ditampilkan"
          href="/admin/tech-stack"
          icon={Cpu}
        >
          <div className="mt-4 flex flex-wrap gap-1.5">
            {[...techStack]
              .sort((a, b) => a.order - b.order)
              .slice(0, 4)
              .map((tech) => (
                <span
                  key={tech.slug}
                  className="rounded-md bg-neutral-100 px-2 py-1 text-[11px] font-medium text-neutral-600 dark:bg-neutral-900 dark:text-neutral-300"
                >
                  {tech.name}
                </span>
              ))}
            {techStack.length > 4 && (
              <span className="rounded-md px-2 py-1 text-[11px] text-neutral-400">
                +{techStack.length - 4}
              </span>
            )}
          </div>
        </StatCard>
      </section>

      <section className="grid gap-6 xl:grid-cols-3">
        <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.03)] dark:border-neutral-800 dark:bg-neutral-950 xl:col-span-2">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-sm font-semibold">Proyek Terbaru</h2>
              <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                {projects.length} project terdaftar
              </p>
            </div>
            <Link
              href="/admin/projects"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-500 transition-colors hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
            >
              Lihat semua
              <ArrowRight size={13} />
            </Link>
          </div>

          {recentProjects.length === 0 ? (
            <p className="mt-6 text-sm text-neutral-500 dark:text-neutral-400">
              Belum ada project yang ditambahkan.
            </p>
          ) : (
            <div className="mt-5 divide-y divide-neutral-100 dark:divide-neutral-900">
              {recentProjects.map((project) => (
                <Link
                  key={project.id}
                  href={`/projects/${project.slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 py-3.5 first:pt-0 last:pb-0"
                >
                  <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-lg border border-neutral-200 bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900">
                    <Image
                      src={project.thumbnail}
                      alt={project.title}
                      fill
                      sizes="80px"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p className="truncate text-sm font-medium">
                        {project.title}
                      </p>
                      {project.featured && (
                        <span className="hidden shrink-0 rounded-full bg-neutral-900 px-2 py-0.5 text-[10px] font-semibold text-white dark:bg-white dark:text-neutral-900 sm:inline">
                          Featured
                        </span>
                      )}
                    </div>
                    <p className="mt-1 truncate text-xs text-neutral-500 dark:text-neutral-400">
                      {project.category}
                      {project.year ? ` · ${project.year}` : ""}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-3">
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
                        project.published
                          ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300"
                          : "bg-neutral-100 text-neutral-500 dark:bg-neutral-900 dark:text-neutral-400"
                      }`}
                    >
                      {project.published ? "Published" : "Draft"}
                    </span>
                    <ArrowUpRight
                      size={15}
                      className="text-neutral-400 transition-colors group-hover:text-neutral-900 dark:group-hover:text-white"
                    />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.03)] dark:border-neutral-800 dark:bg-neutral-950">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-sm font-semibold">Kelengkapan Situs</h2>
              <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                {completedItems} dari {completenessItems.length} bagian terisi
              </p>
            </div>
            <span className="text-2xl font-semibold tracking-tight">
              {completenessPercentage}%
            </span>
          </div>

          <div className="mt-4 h-2 overflow-hidden rounded-full bg-neutral-100 dark:bg-neutral-900">
            <div
              className="h-full rounded-full bg-neutral-900 transition-all dark:bg-white"
              style={{ width: `${completenessPercentage}%` }}
            />
          </div>

          <ul className="mt-5 space-y-2.5">
            {completenessItems.map((item) => (
              <li
                key={item.label}
                className="flex items-center gap-2.5 text-sm"
              >
                {item.complete ? (
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                    <Check size={12} strokeWidth={2.5} />
                  </span>
                ) : (
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-neutral-100 text-neutral-400 dark:bg-neutral-900">
                    <Circle size={11} />
                  </span>
                )}
                <span
                  className={
                    item.complete
                      ? "text-neutral-700 dark:text-neutral-300"
                      : "text-neutral-500 dark:text-neutral-500"
                  }
                >
                  {item.label}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-5 flex items-center justify-between border-t border-neutral-100 pt-4 text-xs text-neutral-500 dark:border-neutral-900 dark:text-neutral-400">
            <span>{siteSettings.socialLinks.length} social links</span>
            <Link
              href="/admin/settings"
              className="inline-flex items-center gap-1.5 font-medium text-neutral-900 transition-colors hover:text-neutral-600 dark:text-white dark:hover:text-neutral-300"
            >
              Kelola
              <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.03)] dark:border-neutral-800 dark:bg-neutral-950">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-sm font-semibold">Aksi Cepat</h2>
            <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
              Pintasan untuk menambah konten dan mengatur situs
            </p>
          </div>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {quickActions.map((action) => {
            const Icon = action.icon;

            return (
              <Link
                key={action.href}
                href={action.href}
                className="group flex items-center gap-3 rounded-xl border border-neutral-200 px-4 py-3.5 transition-all hover:border-neutral-300 hover:bg-neutral-50 dark:border-neutral-800 dark:hover:border-neutral-700 dark:hover:bg-neutral-900/60"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-neutral-100 text-neutral-700 transition-colors group-hover:bg-neutral-900 group-hover:text-white dark:bg-neutral-900 dark:text-neutral-300 dark:group-hover:bg-white dark:group-hover:text-neutral-900">
                  <Icon size={16} />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-medium">
                    {action.label}
                  </span>
                  <span className="mt-0.5 block truncate text-xs text-neutral-500 dark:text-neutral-400">
                    {action.description}
                  </span>
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.03)] dark:border-neutral-800 dark:bg-neutral-950">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-sm font-semibold">Status Publikasi</h2>
              <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                {totalPublished} published · {totalDrafts} draft ·{" "}
                {overallPublishedPercentage}% siap tampil
              </p>
            </div>
            <ShieldCheck size={18} className="text-neutral-400" />
          </div>

          <div className="mt-6 space-y-5">
            <PublicationRow
              label="Projects"
              published={publishedProjects.length}
              total={projects.length}
            />
            <PublicationRow
              label="Certificates"
              published={publishedCertificates.length}
              total={certificates.length}
            />
            <PublicationRow
              label="Activities"
              published={publishedActivities.length}
              total={activities.length}
            />
            <PublicationRow
              label="Journey"
              published={publishedJourney.length}
              total={journey.length}
            />
          </div>
        </div>

        <div className="grid gap-6">
          <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.03)] dark:border-neutral-800 dark:bg-neutral-950">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-sm font-semibold">Aktivitas Terbaru</h2>
                <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                  {activities.length} aktivitas tercatat
                </p>
              </div>
              <Link
                href="/admin/activities"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-500 transition-colors hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
              >
                Kelola
                <ArrowRight size={13} />
              </Link>
            </div>

            {recentActivities.length === 0 ? (
              <p className="mt-6 text-sm text-neutral-500 dark:text-neutral-400">
                Belum ada aktivitas.
              </p>
            ) : (
              <div className="mt-4 divide-y divide-neutral-100 dark:divide-neutral-900">
                {recentActivities.map((activity) => (
                  <Link
                    key={activity.id}
                    href={`/activities/${activity.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3.5 py-3 first:pt-0 last:pb-0"
                  >
                    <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg border border-neutral-200 bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900">
                      <Image
                        src={activity.thumbnail}
                        alt={activity.title}
                        fill
                        sizes="44px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">
                        {activity.title}
                      </p>
                      <p className="mt-0.5 truncate text-xs text-neutral-500 dark:text-neutral-400">
                        {activity.organization} · {activity.year}
                      </p>
                    </div>
                    <ArrowUpRight
                      size={14}
                      className="shrink-0 text-neutral-400 transition-colors group-hover:text-neutral-900 dark:group-hover:text-white"
                    />
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.03)] dark:border-neutral-800 dark:bg-neutral-950">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-sm font-semibold">Sertifikat Terbaru</h2>
                <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                  {pdfCertificates.length} PDF ·{" "}
                  {certificates.length - pdfCertificates.length} gambar
                </p>
              </div>
              <Link
                href="/admin/certificates"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-500 transition-colors hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
              >
                Kelola
                <ArrowRight size={13} />
              </Link>
            </div>

            {recentCertificates.length === 0 ? (
              <p className="mt-6 text-sm text-neutral-500 dark:text-neutral-400">
                Belum ada sertifikat.
              </p>
            ) : (
              <div className="mt-4 divide-y divide-neutral-100 dark:divide-neutral-900">
                {recentCertificates.map((certificate) => {
                  const Icon =
                    certificate.type === "pdf" ? FileText : ImageIcon;

                  return (
                    <Link
                      key={certificate.id}
                      href="/certificates"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-3.5 py-3 first:pt-0 last:pb-0"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-neutral-200 bg-neutral-50 text-neutral-500 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400">
                        <Icon size={17} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium">
                          {certificate.title}
                        </p>
                        <p className="mt-0.5 text-xs uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                          {certificate.type}
                        </p>
                      </div>
                      <span
                        className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium ${
                          certificate.published
                            ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300"
                            : "bg-neutral-100 text-neutral-500 dark:bg-neutral-900 dark:text-neutral-400"
                        }`}
                      >
                        {certificate.published ? "Published" : "Draft"}
                      </span>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="flex flex-col gap-4 rounded-2xl border border-neutral-200 bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.03)] dark:border-neutral-800 dark:bg-neutral-950 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-neutral-100 text-neutral-700 dark:bg-neutral-900 dark:text-neutral-300">
            <Clock size={16} />
          </span>
          <div>
            <h2 className="text-sm font-semibold">Alur Kerja Konten</h2>
            <p className="mt-1 text-xs leading-relaxed text-neutral-500 dark:text-neutral-400">
              Data tersimpan sebagai JSON di folder `data` dan file upload di
              `public/uploads`.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            href="/admin/projects"
            className="inline-flex items-center gap-1.5 rounded-lg bg-neutral-900 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-neutral-800 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200"
          >
            <Plus size={14} />
            Kelola Projects
          </Link>
          <Link
            href="/admin/journey"
            className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 px-3.5 py-2 text-xs font-medium text-neutral-700 transition-colors hover:bg-neutral-100 dark:border-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-900"
          >
            <Milestone size={14} />
            Kelola Journey
          </Link>
        </div>
      </section>
    </div>
  );
}
