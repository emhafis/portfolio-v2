import { readJsonFile } from "@/lib/storage/json-storage";
import type { SiteSettings } from "@/types/site-settings";

const SITE_SETTINGS_FILE = "site-settings.json";

const DEFAULT_SITE_SETTINGS: SiteSettings = {
  profile: {
    name: "",
    role: "",
    bio: "",
    profileImage: "/profile.jpg",
    cartoonImage: "/profile-cartoon.png",
    cvUrl: "/CV-Muhammad-Hafidz.pdf",
  },
  currentFocus: [],
  contact: {
    email: "",
  },
  socialLinks: [],
};

export async function getSiteSettings(): Promise<SiteSettings> {
  return readJsonFile<SiteSettings>(SITE_SETTINGS_FILE, DEFAULT_SITE_SETTINGS);
}
