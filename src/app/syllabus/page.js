"use client";
import React, { useState, useEffect } from "react";
import RingLoader from "react-spinners/RingLoader";
import { useRouter } from "next/navigation";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Head from "next/head";

export default function SyllabusSection() {
  const router = useRouter();
  const [syllabusData, setSyllabusData] = useState([]);
  const [selectedSession, setSelectedSession] = useState("");
  const [selectedSyllabus, setSelectedSyllabus] = useState(null);
  const [loading, setLoading] = useState(false);

  const sessions = ["2024-2028", "2023-2027", "2022-2026", "2021-2025"];

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (!isLoggedIn || isLoggedIn === "false") {
      router.replace("/auth/Login");
    }
  }, [router]);

  const handleSessionChange = async (e) => {
    setSelectedSession(e.target.value);
    const userString = localStorage.getItem("user");
    if (userString) {
      const user = JSON.parse(userString);
      setLoading(true);
      try {
        const response = await axios.post(
          `https://backend.mmmut.xyz/api/resources/get-resources/syllabus/${user._id}`,
          { session: e.target.value },
          {
            headers: {
              "Content-Type": "application/json",
              token: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );
        setSyllabusData(response.data.resources);
      } catch (error) {
        console.error("Error fetching syllabus:", error);
      } finally {
        setLoading(false);
      }
    } else {
      toast.error("Session expired. Please login again.");
      console.error("User data not found.");
    }
  };

  const handleViewSyllabus = (note) => {
    const driveLink = note.link;
    const isGoogleDrive = driveLink.includes("drive.google.com");
    let embedLink = "";

    if (isGoogleDrive) {
      const fileId = driveLink.match(/[-\w]{25,}/);
      if (fileId) {
        embedLink = `https://drive.google.com/file/d/${fileId[0]}/preview`;
      }
    }

    if (embedLink) {
      setSelectedSyllabus({ ...note, embedLink });
    } else {
      setSelectedSyllabus(note);
    }
  };

  return (
    <>
      <Head>
        <title>
          MMMUT Syllabus | Madan Mohan Malaviya University of Technology
        </title>
        <meta
          name="description"
          content="Access MMMUT (Madan Mohan Malaviya University of Technology) academic syllabus, course materials, and study resources. Available for all branches including B.Tech, M.Tech, MCA, MBA, and more. Part of Samagra MMMUT - Your complete academic companion."
        />
        <meta
          name="keywords"
          content="mmmut syllabus, mmmut.ac.in syllabus, mmmut gorakhpur syllabus, samagra mmmut, samarth mmmut, mmmut btech syllabus, mmmut mca syllabus, mmmut mtech syllabus, mmmut academic resources, mmmut study materials"
        />

        {/* Open Graph / Social Media Meta Tags */}
        <meta
          property="og:title"
          content="MMMUT Academic Syllabus | Samagra MMMUT"
        />
        <meta
          property="og:description"
          content="Access complete MMMUT syllabus and academic resources through Samagra - The official academic companion app for MMMUT students."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://yourwebsite.com/syllabus" />

        {/* Additional SEO Meta Tags */}
        <link rel="canonical" href="https://yourwebsite.com/syllabus" />
        <meta name="robots" content="index, follow" />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-8 px-4 sm:px-6 lg:px-8 transition-all duration-300">
        <ToastContainer />

        {/* Hero Section */}
        <header className="max-w-7xl mx-auto text-center mb-12 space-y-4">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-purple-500 to-indigo-600 mb-4 animate-gradient">
            MMMUT Academic Syllabus
          </h1>
          <p className="text-gray-600 dark:text-gray-300 text-lg md:text-xl font-medium max-w-2xl mx-auto">
            Official syllabus and study materials for MMMUT Gorakhpur students
          </p>
          {/* Breadcrumb for SEO */}
          <nav
            aria-label="breadcrumb"
            className="text-sm text-gray-500 dark:text-gray-400"
          >
            <ol
              itemScope
              itemType="https://schema.org/BreadcrumbList"
              className="flex justify-center space-x-2"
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
                <span itemProp="name">Syllabus</span>
                <meta itemProp="position" content="2" />
              </li>
            </ol>
          </nav>
        </header>

        {/* Main Content */}
        <main
          className="max-w-7xl mx-auto"
          itemScope
          itemType="https://schema.org/Course"
        >
          {/* Session Filter */}
          <div className="mb-8">
            <div className="max-w-md mx-auto">
              <select
                value={selectedSession}
                onChange={handleSessionChange}
                className="w-full px-4 py-3 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-200 font-medium focus:ring-2 focus:ring-blue-500 transition-all duration-200 shadow-lg"
              >
                <option value="" disabled>
                  Select Academic Session
                </option>
                {sessions.map((session) => (
                  <option key={session} value={session}>
                    {session}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Content Area */}
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-filter backdrop-blur-xl rounded-3xl shadow-2xl p-6 border border-gray-200/50 dark:border-gray-700/50">
            {loading ? (
              <div className="flex flex-col items-center justify-center py-20">
                <RingLoader color="#3B82F6" size={60} />
                <p className="mt-4 text-gray-600 dark:text-gray-400 animate-pulse">
                  Loading syllabus...
                </p>
              </div>
            ) : selectedSyllabus ? (
              // Syllabus Viewer
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b border-gray-200 dark:border-gray-700">
                  <h2 className="text-2xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
                    {selectedSyllabus.department} - Syllabus {selectedSession}
                  </h2>
                  <button
                    onClick={() => setSelectedSyllabus(null)}
                    className="px-4 py-2 text-sm text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all duration-200"
                  >
                    ← Back to List
                  </button>
                </div>
                <div className="h-[700px] rounded-xl overflow-hidden bg-gray-50 dark:bg-gray-900">
                  <iframe
                    src={selectedSyllabus.embedLink}
                    className="w-full h-full border-0"
                    allow="fullscreen"
                    sandbox="allow-scripts allow-same-origin"
                    scrolling="yes"
                  ></iframe>
                </div>
              </div>
            ) : (
              // Syllabus Grid
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {syllabusData.length > 0 ? (
                  syllabusData.map((resource) => (
                    <div
                      key={resource._id}
                      onClick={() => handleViewSyllabus(resource)}
                      className="group bg-white dark:bg-gray-900 rounded-xl p-6 shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 cursor-pointer border border-gray-100 dark:border-gray-700"
                    >
                      <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">
                        {resource.department}
                      </h3>
                      <div className="space-y-2 mb-4">
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          <span className="font-medium">Session:</span>{" "}
                          {resource.session}
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          <span className="font-medium">Year:</span>{" "}
                          {resource.year}
                        </p>
                      </div>
                      <button className="w-full px-4 py-2 bg-gradient-to-r from-blue-500 via-blue-600 to-indigo-600 text-white rounded-lg font-medium transform group-hover:scale-[1.02] transition-all duration-200">
                        View Syllabus
                      </button>
                    </div>
                  ))
                ) : (
                  <div className="col-span-full text-center py-12">
                    <div className="max-w-md mx-auto bg-gray-50 dark:bg-gray-900/50 rounded-2xl p-8">
                      <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-4">
                        {selectedSession
                          ? "No syllabus available for selected session"
                          : "Select a session to view syllabus"}
                      </h3>
                      {!selectedSession && (
                        <p className="text-gray-600 dark:text-gray-400 mb-6">
                          Choose an academic session from the dropdown above
                        </p>
                      )}
                      <a
                        href="https://play.google.com/store/apps/details?id=com.indigle.samagra&pcampaignid=web_share"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-500 via-blue-600 to-indigo-600 text-white font-medium rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
                      >
                        Download Samagra App
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-5 w-5 ml-2 animate-bounce"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </a>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </main>

        {/* SEO Footer */}
        <footer className="max-w-7xl mx-auto mt-12 text-center text-sm text-gray-500 dark:text-gray-400">
          <p>
            Samagra MMMUT - The Academic resource platform for Madan Mohan
            Malaviya University of Technology, Gorakhpur
          </p>
          <p className="mt-2">
            Available courses: B.Tech, M.Tech, MCA, MBA, B.Pharma and more
          </p>
        </footer>

        {/* Schema.org JSON-LD */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "MMMUT Academic Syllabus",
            description:
              "Access official MMMUT syllabus and academic resources through Samagra - The academic companion app for MMMUT students.",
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
          })}
        </script>
      </div>
    </>
  );
}
