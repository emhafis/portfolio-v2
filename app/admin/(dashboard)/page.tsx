import Link from "next/link";
import {
  Activity,
  Award,
  Cpu,
  FolderKanban,
  Milestone,
  type LucideIcon,
} from "lucide-react";

import { getActivities } from "@/lib/data/activities";
import { getCertificates } from "@/lib/data/certificates";
import { getJourney } from "@/lib/data/journey";
import { getProjects } from "@/lib/data/projects";
import { getTechStack } from "@/lib/data/tech-stack";

export const instant = false;

type StatCard = {
  label: string;
  href: string;
  icon: LucideIcon;
  total: number;
  published: number;
};

export default async function AdminDashboardPage() {
  const [projects, certificates, activities, techStack, journey] =
    await Promise.all([
      getProjects(),
      getCertificates(),
      getActivities(),
      getTechStack(),
      getJourney(),
    ]);

  const stats: StatCard[] = [
    {
      label: "Projects",
      href: "/admin/projects",
      icon: FolderKanban,
      total: projects.length,
      published: projects.filter((item) => item.published).length,
    },
    {
      label: "Certificates",
      href: "/admin/certificates",
      icon: Award,
      total: certificates.length,
      published: certificates.filter((item) => item.published).length,
    },
    {
      label: "Activities",
      href: "/admin/activities",
      icon: Activity,
      total: activities.length,
      published: activities.filter((item) => item.published).length,
    },
    {
      label: "Tech Stack",
      href: "/admin/tech-stack",
      icon: Cpu,
      total: techStack.length,
      published: techStack.length,
    },
    {
      label: "Journey",
      href: "/admin/journey",
      icon: Milestone,
      total: journey.length,
      published: journey.filter((item) => item.published).length,
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm text-neutral-500 dark:text-neutral-400">
          Overview
        </p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">
          Dashboard
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
          Ringkasan konten portfolio. Perubahan yang disimpan dari panel admin
          akan tercermin pada halaman publik.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <Link
              key={stat.label}
              href={stat.href}
              className="group rounded-xl border border-neutral-200 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-neutral-300 hover:shadow-sm dark:border-neutral-800 dark:bg-neutral-950 dark:hover:border-neutral-700"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-neutral-500 dark:text-neutral-400">
                  {stat.label}
                </span>
                <Icon
                  size={18}
                  className="text-neutral-400 transition-colors group-hover:text-neutral-700 dark:group-hover:text-neutral-200"
                />
              </div>

              <p className="mt-4 text-3xl font-semibold tracking-tight">
                {stat.total}
              </p>

              <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                {stat.label === "Tech Stack"
                  ? "teknologi terdaftar"
                  : `${stat.published} published`}
              </p>
            </Link>
          );
        })}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-950">
          <h2 className="text-sm font-semibold">Status CMS</h2>
          <ul className="mt-4 space-y-3 text-sm text-neutral-600 dark:text-neutral-400">
            <li className="flex items-start justify-between gap-4 border-b border-neutral-100 pb-3 dark:border-neutral-900">
              <span>Penyimpanan data</span>
              <span className="font-medium text-neutral-900 dark:text-white">
                JSON filesystem
              </span>
            </li>
            <li className="flex items-start justify-between gap-4 border-b border-neutral-100 pb-3 dark:border-neutral-900">
              <span>Penyimpanan file</span>
              <span className="font-medium text-neutral-900 dark:text-white">
                /public/uploads
              </span>
            </li>
            <li className="flex items-start justify-between gap-4">
              <span>Proteksi admin</span>
              <span className="font-medium text-neutral-900 dark:text-white">
                Session cookie
              </span>
            </li>
          </ul>
        </div>

        <div className="rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-950">
          <h2 className="text-sm font-semibold">Akses Cepat</h2>
          <p className="mt-2 text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
            Pilih modul konten di sidebar untuk mulai mengelola data portfolio.
          </p>

          <Link
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center justify-center rounded-lg bg-neutral-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-800 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200"
          >
            Lihat Website Publik
          </Link>
        </div>
      </div>
    </div>
  );
}
