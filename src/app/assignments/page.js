"use client"; // Include if you're using this component in a Next.js Client Component
import React from "react";
import SamagraDownload from "../../components/web/DownloadButton";

const DownloadSection = () => {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="w-full max-w-7xl h-96 p-8 text-center bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700 flex flex-col justify-center">
        <h5 className="mb-4 text-4xl font-bold text-gray-900 dark:text-white">
          Work fast from anywhere
        </h5>
        <p className="mb-6 text-lg text-gray-500 sm:text-xl dark:text-gray-400">
          For assignments, download our app Samagra!
          <h2 className="text-2xl font-bold mb-6 text-center text-white">
            Download Samagra App
          </h2>
        </p>
        <div className="items-center justify-center space-y-4 sm:flex sm:space-y-0 sm:space-x-4 rtl:space-x-reverse">
          <a
            href="https://play.google.com/store/apps/details?id=com.indigle.samagra&pcampaignid=web_share"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto bg-gray-800 hover:bg-gray-700 focus:ring-4 focus:outline-none focus:ring-gray-300 text-white rounded-lg inline-flex items-center justify-center px-6 py-3 dark:bg-gray-700 dark:hover:bg-gray-600 dark:focus:ring-gray-700"
          >
            <SamagraDownload className="py-2" />
          </a>
          <svg
            className="me-3 w-10 h-10"
            aria-hidden="true"
            focusable="false"
            data-prefix="fab"
            data-icon="google-play"
            role="img"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 512 512"
          >
            <path
              fill="currentColor"
              d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1zM47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0zm425.2 225.6l-58.9-34.1-65.7 64.5 65.7 64.5 60.1-34.1c18-14.3 18-46.5-1.2-60.8zM104.6 499l280.8-161.2-60.1-60.1L104.6 499z"
            ></path>
          </svg>
          <div className="text-left rtl:text-right">
            <div className="mb-1 text-sm">Get it on</div>
            <div className="-mt-1 font-sans text-base font-semibold">
              Samagra App
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DownloadSection;
