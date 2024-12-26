import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/web/Navbar";
import Hero from "@/components/web/Hero";
import Script from "next/script"; // Import next/script for Google Analytics

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "MMMUT RESO",
  description: "MMMUT RESO",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <meta
        name="google-site-verification"
        content="o-djtsNYK7RRbT9d-Y97HSb6vBX_j8mS_9sWBjEMYLY"
      />
      <body className={inter.className}>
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

        <Navbar />
        <div className="flex">
          <Hero />
          <main className="flex-1 p-6">{children}</main>
        </div>
      </body>
    </html>
  );
}
