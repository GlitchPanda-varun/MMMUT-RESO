import { Suspense } from "react";
import NoticesClient from "./NoticesClient";

// Metadata for the page
export const metadata = {
  title: "Academic Notices | MMMUT Student Portal",
  description:
    "Access all academic notices, announcements, and updates from Madan Mohan Malaviya University of Technology (MMMUT). Stay informed about important academic information.",
  keywords:
    "MMMUT notices, academic announcements, university updates, MMMUT portal, student notifications",
};

export default function NoticesPage() {
  return (
    <Suspense fallback={<NoticesLoading />}>
      <NoticesClient />
    </Suspense>
  );
}

function NoticesLoading() {
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white p-4 pt-12">
      <div className="max-w-7xl mx-auto w-full">
        <h1 className="text-4xl font-bold text-center mb-8 mt-2 animate-pulse bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
          Academic Notices
        </h1>
        <div className="flex flex-col lg:flex-row flex-1 gap-6">
          <div className="flex-1 rounded-xl bg-gray-800/30 backdrop-blur-lg p-6">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="mb-4 p-6 rounded-xl border border-gray-700/50 bg-gray-800/40 animate-pulse"
              >
                <div className="h-6 bg-gray-700/50 rounded w-3/4 mb-3"></div>
                <div className="h-4 bg-gray-700/50 rounded w-1/2"></div>
              </div>
            ))}
          </div>
          <div className="flex-1 rounded-xl bg-gray-800/30 backdrop-blur-lg p-6">
            <div className="h-8 bg-gray-700/50 rounded w-1/2 mb-6"></div>
            <div className="h-[600px] bg-gray-700/50 rounded"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
