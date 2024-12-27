import { Suspense } from "react";
import dynamic from "next/dynamic";
import { Metadata } from "next";

// Dynamic import of client components
const NotesClient = dynamic(() => import("./NotesClient"), {
  ssr: false,
  loading: () => <NotesLoadingFallback />,
});

// Loading Fallback Component
const NotesLoadingFallback = () => (
  <div className="min-h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="animate-pulse space-y-8">
        <div className="h-12 bg-gray-200 dark:bg-gray-700 rounded-lg w-3/4 mx-auto" />
        <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded-lg w-1/2 mx-auto" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-[200px] bg-gray-200 dark:bg-gray-700 rounded-xl"
            />
          ))}
        </div>
      </div>
    </div>
  </div>
);

// Metadata for SEO
export const metadata = {
  title: "MMMUT Study Notes | MMMUT RESO",
  description:
    "Access comprehensive study notes for MMMUT courses. Find subject-wise notes, study materials, and resources for engineering students.",
  keywords:
    "MMMUT notes, engineering notes, study materials, MMMUT study resources",
  openGraph: {
    title: "MMMUT Academic Notes | Samagra MMMUT",
    description:
      "Access complete MMMUT academic notes and study materials through Samagra - The official academic companion app for MMMUT students.",
    type: "website",
    url: "https://samagra.mmmut.xyz/notes",
    images: [
      {
        url: "https://samagra.mmmut.xyz/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "MMMUT Academic Notes",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MMMUT Academic Notes | Samagra MMMUT",
    description:
      "Access complete MMMUT academic notes and study materials through Samagra.",
    images: ["https://samagra.mmmut.xyz/twitter-image.jpg"],
  },
  alternates: {
    canonical: "https://samagra.mmmut.xyz/notes",
  },
};

// Structured Data
const structuredData = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "MMMUT Academic Notes",
  description:
    "Access official MMMUT academic notes and study materials through Samagra - The academic companion app for MMMUT students.",
  provider: {
    "@type": "Organization",
    name: "Madan Mohan Malaviya University of Technology",
    alternateName: "MMMUT",
    url: "https://mmmut.ac.in",
  },
  about: {
    "@type": "Organization",
    name: "MMMUT Gorakhpur",
    description:
      "Madan Mohan Malaviya University of Technology - Premier technical institution in Uttar Pradesh",
  },
  audience: {
    "@type": "EducationalAudience",
    educationalRole: "student",
  },
  offers: {
    "@type": "Offer",
    availability: "https://schema.org/InStock",
    price: "0",
    priceCurrency: "INR",
  },
};

export default function NotesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        {/* SEO-friendly header */}
        <header className="max-w-7xl mx-auto text-center py-12 px-4">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-purple-500 to-indigo-600 mb-4 animate-gradient">
            MMMUT Academic Notes
          </h1>
          <p className="text-gray-600 dark:text-gray-300 text-lg md:text-xl font-medium max-w-2xl mx-auto">
            Access comprehensive study materials and notes for all MMMUT courses
          </p>

          {/* Breadcrumb for SEO */}
          <nav aria-label="breadcrumb" className="mt-4">
            <ol
              itemScope
              itemType="https://schema.org/BreadcrumbList"
              className="flex justify-center space-x-2 text-sm text-gray-500"
            >
              <li
                itemProp="itemListElement"
                itemScope
                itemType="https://schema.org/ListItem"
              >
                <a itemProp="item" href="/">
                  <span itemProp="name">Home</span>
                </a>
                <meta itemProp="position" content="1" />
              </li>
              <li className="mx-2">/</li>
              <li
                itemProp="itemListElement"
                itemScope
                itemType="https://schema.org/ListItem"
              >
                <span itemProp="name">Academic Notes</span>
                <meta itemProp="position" content="2" />
              </li>
            </ol>
          </nav>
        </header>

        {/* Client Component wrapped in Suspense */}
        <Suspense fallback={<NotesLoadingFallback />}>
          <NotesClient />
        </Suspense>

        {/* SEO Footer */}
        <footer className="max-w-7xl mx-auto mt-12 text-center text-sm text-gray-500 dark:text-gray-400 px-4 pb-8">
          <p>
            Part of Samagra MMMUT - The official academic resource platform for
            Madan Mohan Malaviya University of Technology, Gorakhpur
          </p>
          <p className="mt-2">
            Available for all branches: CSE, IT, ECE, EE, CE, CHE, and more
          </p>
        </footer>
      </div>
    </>
  );
}
