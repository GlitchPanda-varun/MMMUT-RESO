import { Inter } from "next/font/google";
import Navbar from "@/components/web/Navbar";
import Hero from "@/components/web/Hero";
import Script from "next/script"; // For Google Analytics
import "../../../app/globals.css"; // Import global styles

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Club Details",
  description: "Details of club",
};

export default function ClubLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>
        {/* Google Analytics */}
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

        {/* Navbar */}
        <Navbar />
        <div className="flex">
          <Hero />
          <main className="flex-1 p-6">{children}</main>
        </div>
      </body>
    </html>
  );
}
