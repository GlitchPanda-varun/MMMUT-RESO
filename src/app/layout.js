import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "../components/web/Navbar";
import Hero from "../components/web/Hero";
import Script from "next/script";
import ClientHero from "../components/web/ClientHero";
import { Toaster } from "sonner";
import { notFound } from 'next/navigation';

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "MMMUT RESO - Educational Resources for MMMUT Students",
  description:
    "Access study materials, notes, syllabus, job updates, and notices for Madan Mohan Malaviya University of Technology (MMMUT) students. Find comprehensive educational resources all in one place.",
  keywords:
    "MMMUT, Madan Mohan Malaviya University of Technology, study materials, notes, syllabus, job updates, college notices, engineering education",
  authors: [{ name: "MMMUT RESO" }],
  openGraph: {
    title: "MMMUT RESO - Educational Resources for MMMUT Students",
    description:
      "Access study materials, notes, syllabus, job updates, and notices for MMMUT students",
    url: "https://student.mmmut.xyz",
    siteName: "MMMUT RESO",
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "o-djtsNYK7RRbT9d-Y97HSb6vBX_j8mS_9sWBjEMYLY",
  },
};

export default function RootLayout({ children }) {
  const handleNotFound = () => {
    notFound();
  };

  return (
    <html lang="en" className="dark">
      <head>
        <link rel="canonical" href="https://student.mmmut.xyz" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=0"
        />
      </head>
      <body className={`${inter.className} text-base`}>
        <Script
          id="google-analytics"
          src="https://www.googletagmanager.com/gtag/js?id=G-X0YZLBE8LR"
        />
        <Script
          id="google-analytics"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-X0YZLBE8LR');
            `,
          }}
        />

        <div className="layout-wrapper">
          <Navbar />
          <div className="flex">
            <ClientHero />
            <div className="flex-1">
              {children}
            </div>
          </div>
        </div>
        <Toaster />
      </body>
    </html>
  );
}
