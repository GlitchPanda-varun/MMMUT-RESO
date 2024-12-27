export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "MMMUT RESO",
  url: "https://student.mmmut.xyz",
  description: "Educational resources platform for MMMUT students",
  potentialAction: {
    "@type": "SearchAction",
    target: "https://student.mmmut.xyz/search?q={search_term_string}",
    "query-input": "required name=search_term_string",
  },
};

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: "MMMUT RESO",
  url: "https://student.mmmut.xyz",
  description:
    "Educational resources platform for Madan Mohan Malaviya University of Technology students",
};
