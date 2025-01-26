import { siteConfig } from "@/app/metadata";

export function generateDepartmentMetadata(department) {
  const pageTitle = `${department.name} Department | MMMUT Engineering College`;
  const pageDescription = `Learn about ${department.name} at MMMUT. ${department.description} Explore our faculty, courses, vision, and mission.`;

  return {
    title: pageTitle,
    description: pageDescription,
    keywords: `${
      department.name
    }, MMMUT, engineering department, ${department.courses
      ?.map((c) => c.name)
      .join(", ")}`,
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      url: `${siteConfig.url}/department/${department.slug}`,
      images: [department.image[0]],
    },
  };
}
