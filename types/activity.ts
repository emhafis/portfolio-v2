export interface Activity {
  id: number;
  slug: string;

  title: string;
  category: string;
  organization: string;
  year: string;

  description: string;
  thumbnail: string;
  images: string[];

  published: boolean;
  order: number;
}
