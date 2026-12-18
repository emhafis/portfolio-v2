export type SocialIcon = "github" | "linkedin" | "instagram" | "email";

export interface SocialLink {
  label: string;
  username: string;
  url: string;
  icon: SocialIcon;
}

export interface SiteSettings {
  profile: {
    name: string;
    role: string;
    bio: string;
    profileImage: string;
    cartoonImage: string;
    cvUrl: string;
  };
  currentFocus: string[];
  contact: {
    email: string;
  };
  socialLinks: SocialLink[];
}
