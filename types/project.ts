export interface Project {
  id: number;
  slug: string;

  title: string;
  description: string;
  category: string;
  year: string;

  thumbnail: string;
  images: string[];

  tech: string[];
  learned: string[];

  demo?: string;
  github?: string;

  published: boolean;
  featured: boolean;
  order: number;
}
