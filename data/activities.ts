import type { Activity } from "@/types/activity";

export const activities: Activity[] = [
  {
    id: 1,
    published: true,
    order: 1,
    slug: "cbp-rupiah-educator",
    title: "CBP Rupiah Educator",
    category: "Community Education",
    organization: "Bank Indonesia KPw Provinsi Aceh",
    year: "2024",
    description:
      "Delivered financial literacy education through the CBP Rupiah program, engaging over 6,000 students across 80+ schools in Aceh. Collaborated with educators and communities to promote awareness and responsible use of the Indonesian Rupiah.",
    thumbnail: "/activities/cbp-rupiah/cbp-4.jpeg",
    images: [
      "/activities/cbp-rupiah/cbp-4.jpeg",
      "/activities/cbp-rupiah/cbp-3.jpeg",
      "/activities/cbp-rupiah/cbp-2.jpeg",
      "/activities/cbp-rupiah/cbp-1.jpeg",
    ],
  },
  {
    id: 2,
    published: true,
    order: 2,
    slug: "generasi-baru-indonesia-genbi",
    title: "Generasi Baru Indonesia (GenBI)",
    category: "Community Organization",
    organization: "GenBI Aceh",
    year: "2022 - 2025",
    description:
      "Actively contributed to youth development, social initiatives, and community engagement programs under Bank Indonesia's scholarship community. Collaborated with multidisciplinary teams to organize educational, leadership, and public impact activities while strengthening communication and project coordination skills.",
    thumbnail: "/activities/genbi-aceh/genbi-5.jpeg",
    images: [
      "/activities/genbi-aceh/genbi-5.jpeg",
      "/activities/genbi-aceh/genbi-1.jpeg",
      "/activities/genbi-aceh/genbi-4.jpeg",
      "/activities/genbi-aceh/genbi-3.jpeg",
      "/activities/genbi-aceh/genbi-2.jpeg",
    ],
  },
  {
    id: 3,
    published: true,
    order: 3,
    slug: "youth-advocacy-community-engagement",
    title: "Youth Advocacy & Community Engagement",
    category: "Community Organization",
    organization: "Forum Anak Tanah Rencong",
    year: "2024 - 2025",
    description:
      "Participated in youth empowerment and child participation initiatives through collaborative programs, public campaigns, and community activities. Supported discussions and initiatives aimed at encouraging meaningful youth involvement and social awareness.",
    thumbnail: "/activities/forum-anak/fa-image-2.jpeg",
    images: [
      "/activities/forum-anak/fa-image-2.jpeg",
      "/activities/forum-anak/fa-image-1.jpeg",
      "/activities/forum-anak/fa-image-3.jpeg",
      "/activities/forum-anak/fa-image-4.jpeg",
    ],
  },
];
