import { Suspense } from "react";
import { metadata } from "./metadata";
import TeamsClient from "./TeamsClient";
import TNavbar from "../../components/web/teamcomponent/TNavbar";
import Footer from "../../components/web/Footer";

export { metadata };

export default function TeamsPage() {
  return (
    <>
      {/* <TNavbar /> */}
      <div className="min-h-screen bg-gradient-to-b from-background to-secondary/20">
        {/* Hero Section */}
        <div className="container mx-auto px-4 py-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight tracking-tighter mb-4">
              Meet Our{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-violet-500">
                Team Members
              </span>
            </h1>
            <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto">
              Discover the dedicated individuals who contribute to our student
              community
            </p>
          </div>

          {/* Teams Content */}
          <Suspense
            fallback={
              <div className="min-h-[400px] flex items-center justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary"></div>
              </div>
            }
          >
            <TeamsClient />
          </Suspense>
        </div>
      </div>
      <Footer />
    </>
  );
}
