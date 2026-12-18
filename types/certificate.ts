export interface Certificate {
  id: number;
  title: string;
  description: string;
  image: string;
  type: "image" | "pdf";
  published: boolean;
  order: number;
}
