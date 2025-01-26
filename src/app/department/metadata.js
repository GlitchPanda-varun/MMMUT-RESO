import { siteConfig } from "@/app/metadata";

export const departmentMetadata = {
  title: "Academic Departments | MMMUT Engineering College",
  description:
    "Explore our diverse range of engineering departments at MMMUT, including Civil, Mechanical, Electrical, Computer Science, Electronics & Communication, and Information Technology.",
  openGraph: {
    title: "Academic Departments | MMMUT Engineering College",
    description:
      "Discover academic programs and departments at MMMUT Engineering College. Learn about our faculty, courses, and research opportunities.",
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: "MMMUT Academic Departments",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Academic Departments | MMMUT Engineering College",
    description: "Explore engineering departments at MMMUT Engineering College",
    images: [siteConfig.ogImage],
  },
};
