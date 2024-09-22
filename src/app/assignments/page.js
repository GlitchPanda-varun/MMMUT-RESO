"use client";
import React from "react";
import SamagraDownload from "@/components/web/DownloadButton";

const SkeletonLoading = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <div className="bg-white shadow-lg rounded-lg p-6 max-w-md w-full">
        <p className="text-gray-500 text-sm text-center mt-4">
          For assignments, download our app Samagra!
        </p>
        <h2 className="text-xl font-bold mb-4 text-center text-black">
          Download Samagra App
        </h2>
        <div className="animate-pulse flex flex-col space-y-4">
          {/* Skeleton for the message */}
          <div className="h-6 bg-gray-300 rounded w-3/4 mx-auto"></div>
          <div className="h-6 bg-gray-300 rounded w-5/6 mx-auto"></div>

          {/* Skeleton for download button */}
          <div className="h-12 bg-gray-300 rounded w-full py-2 justify-center"></div>
        </div>

        <a
          href="https://play.google.com/store/apps/details?id=com.indigle.samagra&pcampaignid=web_share"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 text-blue-500 underline py-2"
        >
          <SamagraDownload className="py-2" />
        </a>
      </div>
    </div>
  );
};

export default SkeletonLoading;
