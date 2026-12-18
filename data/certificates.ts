
import type { Certificate } from "@/types/certificate";

export const certificates: Certificate[] = [
  {
    id: 1,
    published: true,
    order: 1,
    title: "Frontend Web Development",
    description: "Certificate of completion for frontend web development training.",
    image: "/certificates/frontend-web-development.jpg",
    type: "image",
  },
  {
    id: 2,
    published: true,
    order: 2,
    title: "JavaScript Programming",
    description: "Certificate of achievement in JavaScript programming fundamentals.",
    image: "/certificates/javascript-programming.pdf",
    type: "pdf",
  },
  {
    id: 3,
    published: true,
    order: 3,
    title: "React Development",
    description: "Certificate of completion for React application development.",
    image: "/certificates/react-development.jpg",
    type: "image",
  },
  {
    id: 4,
    published: true,
    order: 4,
    title: "UI/UX Design Fundamentals",
    description: "Certificate of completion for UI/UX design fundamentals.",
    image: "/certificates/ui-ux-design.pdf",
    type: "pdf",
  },
  {
    id: 5,
    published: true,
    order: 5,
    title: "Responsive Web Design",
    description: "Certificate of achievement in responsive web design.",
    image: "/certificates/responsive-web-design.jpg",
    type: "image",
  },
  {
    id: 6,
    published: true,
    order: 6,
    title: "Web Development Bootcamp",
    description: "Certificate of completion for a web development bootcamp.",
    image: "/certificates/web-development-bootcamp.pdf",
    type: "pdf",
  },
];
