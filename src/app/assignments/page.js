"use client";
import React from "react";
import SamagraDownload from "../../components/web/DownloadButton";

const DownloadSection = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-900 px-4 py-8">
      <div className="w-full max-w-4xl p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-lg transition-all">
        {/* Header Section */}
        <div className="text-center space-y-4 mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
            Access Your Assignments Anywhere
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Download Samagra app to access all your assignments, submit work,
            and stay updated with your academic progress.
          </p>
        </div>

        {/* Download Section */}
        <div className="flex flex-col items-center space-y-8">
          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full mb-8">
            {[
              {
                title: "Easy Access",
                description: "Access assignments anytime, anywhere",
                icon: "📱",
              },
              {
                title: "Quick Submit",
                description: "Submit your work directly through the app",
                icon: "✅",
              },
              {
                title: "Stay Updated",
                description: "Get instant notifications for new assignments",
                icon: "🔔",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="p-6 bg-gray-50 dark:bg-gray-700 rounded-xl text-center hover:shadow-md transition-all"
              >
                <div className="text-3xl mb-3">{feature.icon}</div>
                <h3 className="font-semibold text-lg mb-2 text-gray-900 dark:text-white">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>

          {/* Download Button */}
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <a
              href="https://play.google.com/store/apps/details?id=com.indigle.samagra&pcampaignid=web_share"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 bg-gray-900 hover:bg-gray-800 text-white px-6 py-3 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              <svg
                className="w-8 h-8"
                aria-hidden="true"
                focusable="false"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 512 512"
              >
                <path
                  fill="currentColor"
                  d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1zM47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0zm425.2 225.6l-58.9-34.1-65.7 64.5 65.7 64.5 60.1-34.1c18-14.3 18-46.5-1.2-60.8zM104.6 499l280.8-161.2-60.1-60.1L104.6 499z"
                />
              </svg>
              <div className="text-left">
                <div className="text-xs">GET IT ON</div>
                <div className="text-sm font-semibold">Google Play</div>
              </div>
            </a>
            <SamagraDownload className="w-auto" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DownloadSection;
