"use client";
import React, { useState, Suspense, useEffect } from "react";
import { Tab } from "@headlessui/react";
import { ErrorBoundary } from "react-error-boundary";
import { motion } from "framer-motion";
import Head from "next/head";
import { metadata } from "./metadata";

const LoadingSpinner = () => (
  <div className="flex items-center justify-center min-h-[400px]">
    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
  </div>
);

const ErrorFallback = ({ error }) => (
  <div className="text-center p-4 text-red-500">
    <h2 className="text-lg font-semibold">Something went wrong:</h2>
    <pre className="mt-2">{error.message}</pre>
  </div>
);

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

const ResponsiveTable = ({ children }) => (
  <div className="relative overflow-x-auto shadow-md sm:rounded-lg -mx-4 sm:mx-0">
    <div className="min-w-full inline-block align-middle">{children}</div>
  </div>
);

const AdmissionPage = () => {
  const [categories] = useState({
    "Latest Updates": [
      {
        title: "Important Announcements",
        content: (
          <div className="space-y-4">
            <div className="bg-blue-50 dark:bg-blue-900/30 p-6 rounded-xl">
              <h3 className="text-xl font-semibold text-blue-900 dark:text-blue-100 mb-4">
                Recent Updates
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <span className="flex-shrink-0 h-6 w-6 text-blue-600 mr-2">
                    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </span>
                  <div>
                    <h4 className="font-medium">GATE 2025 Registration</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      Registration process with late fee is now closed for MTech
                      admissions
                    </p>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="flex-shrink-0 h-6 w-6 text-blue-600 mr-2">
                    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </span>
                  <div>
                    <h4 className="font-medium">CUET PG 2025</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      Registration expected to begin in last week of December
                      2024
                    </p>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="flex-shrink-0 h-6 w-6 text-blue-600 mr-2">
                    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </span>
                  <div>
                    <h4 className="font-medium">
                      JEE Main 2025 Important Dates
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      Session 1: Jan 22 - Jan 31, 2025
                      <br />
                      Session 2: Apr 1 - Apr 8, 2025
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        ),
      },
    ],
    "Admission Process": [
      {
        title: "MMMUT Admission Process",
        content: (
          <div className="space-y-6">
            <div className="prose prose-blue max-w-none dark:prose-invert">
              <p className="text-lg">
                Admissions at MMMUT are entirely entrance-based. Candidates must
                qualify for national-level entrance exams specific to each
                course.
              </p>

              <div className="mt-6">
                <h3 className="text-xl font-semibold mb-4">
                  Entrance Exams & Eligibility
                </h3>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
                    <h4 className="font-medium text-blue-600 dark:text-blue-400">
                      B.Tech
                    </h4>
                    <ul className="mt-2 space-y-1 text-sm">
                      <li>• JEE Main qualified</li>
                      <li>• 12th PCM with 60% aggregate</li>
                      <li>• Counselling through UPTU/AKTU</li>
                    </ul>
                  </div>
                  <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
                    <h4 className="font-medium text-blue-600 dark:text-blue-400">
                      M.Tech
                    </h4>
                    <ul className="mt-2 space-y-1 text-sm">
                      <li>• GATE qualified</li>
                      <li>• B.Tech with first division</li>
                      <li>• Written test & counselling</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ),
      },
    ],
    "Courses & Fees": [
      {
        title: "Programs Offered",
        content: (
          <div className="space-y-4 sm:space-y-6">
            <ResponsiveTable>
              <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700 table-auto">
                <thead className="bg-gray-50 dark:bg-gray-800">
                  <tr>
                    <th className="px-3 py-2 sm:px-6 sm:py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      Course
                    </th>
                    <th className="px-3 py-2 sm:px-6 sm:py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      Total Seats
                    </th>
                    <th className="px-3 py-2 sm:px-6 sm:py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      Total Fees (₹)
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200 dark:bg-gray-900 dark:divide-gray-700">
                  <tr className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                    <td className="px-3 py-2 sm:px-6 sm:py-4 text-sm whitespace-nowrap">
                      B.Tech
                    </td>
                    <td className="px-3 py-2 sm:px-6 sm:py-4 text-sm whitespace-nowrap">
                      780
                    </td>
                    <td className="px-3 py-2 sm:px-6 sm:py-4 text-sm whitespace-nowrap">
                      2,20,000
                    </td>
                  </tr>
                  <tr className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                    <td className="px-3 py-2 sm:px-6 sm:py-4 text-sm whitespace-nowrap">
                      B.Pharma
                    </td>
                    <td className="px-3 py-2 sm:px-6 sm:py-4 text-sm whitespace-nowrap">
                      75
                    </td>
                    <td className="px-3 py-2 sm:px-6 sm:py-4 text-sm whitespace-nowrap">
                      4,10,000
                    </td>
                  </tr>
                  <tr className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                    <td className="px-3 py-2 sm:px-6 sm:py-4 text-sm whitespace-nowrap">
                      BBA
                    </td>
                    <td className="px-3 py-2 sm:px-6 sm:py-4 text-sm whitespace-nowrap">
                      75
                    </td>
                    <td className="px-3 py-2 sm:px-6 sm:py-4 text-sm whitespace-nowrap">
                      2,00,000
                    </td>
                  </tr>
                  <tr className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                    <td className="px-3 py-2 sm:px-6 sm:py-4 text-sm whitespace-nowrap">
                      M.Tech
                    </td>
                    <td className="px-3 py-2 sm:px-6 sm:py-4 text-sm whitespace-nowrap">
                      216
                    </td>
                    <td className="px-3 py-2 sm:px-6 sm:py-4 text-sm whitespace-nowrap">
                      1,30,000
                    </td>
                  </tr>
                  <tr className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                    <td className="px-3 py-2 sm:px-6 sm:py-4 text-sm whitespace-nowrap">
                      MBA
                    </td>
                    <td className="px-3 py-2 sm:px-6 sm:py-4 text-sm whitespace-nowrap">
                      60
                    </td>
                    <td className="px-3 py-2 sm:px-6 sm:py-4 text-sm whitespace-nowrap">
                      1,70,000
                    </td>
                  </tr>
                </tbody>
              </table>
            </ResponsiveTable>
          </div>
        ),
      },
    ],
    "Cutoff & Ranking": [
      {
        title: "Previous Year Cutoffs",
        content: (
          <div className="space-y-4 sm:space-y-6">
            <div className="bg-white dark:bg-gray-800 rounded-lg sm:rounded-xl shadow-lg p-4 sm:p-6">
              <h3 className="text-lg sm:text-xl font-semibold mb-4">
                JEE Main 2023 Closing Ranks
              </h3>
              <ResponsiveTable>
                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                  <thead className="bg-gray-50 dark:bg-gray-800">
                    <tr>
                      <th className="px-3 py-2 sm:px-6 sm:py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                        Branch
                      </th>
                      <th className="px-3 py-2 sm:px-6 sm:py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                        Closing Rank
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                    <tr className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                      <td className="px-3 py-2 sm:px-6 sm:py-4 text-sm">
                        Computer Science and Engineering
                      </td>
                      <td className="px-3 py-2 sm:px-6 sm:py-4 text-sm">
                        72,596
                      </td>
                    </tr>
                    <tr className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                      <td className="px-3 py-2 sm:px-6 sm:py-4 text-sm">
                        Information Technology
                      </td>
                      <td className="px-3 py-2 sm:px-6 sm:py-4 text-sm">
                        79,244
                      </td>
                    </tr>
                    <tr className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                      <td className="px-3 py-2 sm:px-6 sm:py-4 text-sm">
                        Electronics & Communication
                      </td>
                      <td className="px-3 py-2 sm:px-6 sm:py-4 text-sm">
                        89,170
                      </td>
                    </tr>
                    <tr className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                      <td className="px-3 py-2 sm:px-6 sm:py-4 text-sm">
                        Electrical Engineering
                      </td>
                      <td className="px-3 py-2 sm:px-6 sm:py-4 text-sm">
                        121,707
                      </td>
                    </tr>
                    <tr className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                      <td className="px-3 py-2 sm:px-6 sm:py-4 text-sm">
                        Mechanical Engineering
                      </td>
                      <td className="px-3 py-2 sm:px-6 sm:py-4 text-sm">
                        162,577
                      </td>
                    </tr>
                  </tbody>
                </table>
              </ResponsiveTable>
            </div>
          </div>
        ),
      },
    ],
  });

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: "easeOut" },
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardHover = {
    rest: { scale: 1 },
    hover: {
      scale: 1.02,
      transition: {
        duration: 0.2,
        ease: "easeInOut",
      },
    },
  };

  const ScrollToTop = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
      const toggleVisibility = () => {
        if (window.pageYOffset > 300) {
          setIsVisible(true);
        } else {
          setIsVisible(false);
        }
      };

      window.addEventListener("scroll", toggleVisibility);
      return () => window.removeEventListener("scroll", toggleVisibility);
    }, []);

    const scrollToTop = () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    };

    return (
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: isVisible ? 1 : 0 }}
        transition={{ duration: 0.2 }}
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 p-4 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
      >
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 10l7-7m0 0l7 7m-7-7v18"
          />
        </svg>
      </motion.button>
    );
  };

  return (
    <ErrorBoundary FallbackComponent={ErrorFallback}>
      <Head>
        <title>{metadata.title}</title>
        <meta name="description" content={metadata.description} />
        <meta name="keywords" content={metadata.keywords} />

        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content={metadata.openGraph.title} />
        <meta
          property="og:description"
          content={metadata.openGraph.description}
        />
        <meta property="og:image" content={metadata.openGraph.images[0].url} />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={metadata.openGraph.title} />
        <meta
          name="twitter:description"
          content={metadata.openGraph.description}
        />
        <meta name="twitter:image" content={metadata.openGraph.images[0].url} />
      </Head>

      <div role="main" aria-label="MMMUT Admission Information">
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
          {/* Hero Section */}
          <header className="relative h-[70vh] sm:h-[80vh] lg:h-[90vh] w-full overflow-hidden">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0">
              <img
                src="/images/mmmut.png"
                alt="MMMUT Campus"
                className="w-full h-full object-cover"
                loading="eager"
                priority="true"
              />
              <div className="absolute inset-0 bg-gradient-to-b sm:bg-gradient-to-r from-blue-900/95 via-blue-800/85 to-blue-900/95 opacity-25" />
            </div>

            {/* Floating Elements - Decorative */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="absolute top-1/4 left-1/4 w-32 sm:w-64 h-32 sm:h-64 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
              <div className="absolute bottom-1/3 right-1/4 w-48 sm:w-96 h-48 sm:h-96 bg-indigo-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
            </div>

            {/* Content */}
            <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col justify-center h-full">
                <div className="max-w-3xl">
                  {/* Badge */}
                  {/* <div className="inline-flex items-center px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-blue-500/10 backdrop-blur-sm border border-blue-200/20 mb-4 sm:mb-6">
                    <span className="animate-pulse w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-blue-400 mr-2" />
                    <span className="text-sm sm:text-base text-gray-800 font-medium">Admissions Open 2024-25</span>
                  </div> */}

                  {/* Main Title */}
                  <h1 className="text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-orange-500 mb-4 sm:mb-6 leading-tight">
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 via-blue-100 to-blue-300">
                      Madan Mohan Malaviya University of Technology
                    </span>
                  </h1>

                  {/* Description - Now visible on mobile
                  <p className="text-base sm:text-lg text-blue-100/90 mb-6 sm:mb-8 max-w-2xl">
                    Join one of the premier technical institutions. Experience world-class education,
                    cutting-edge research facilities, and a vibrant campus life.
                  </p> */}

                  {/* CTA Buttons */}
                  <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                    <button className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-white text-blue-900 rounded-full font-semibold hover:bg-blue-50 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center group">
                      <span>Apply Now</span>
                      <svg
                        className="w-4 h-4 sm:w-5 sm:h-5 ml-2 transform group-hover:translate-x-1 transition-transform"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 7l5 5m0 0l-5 5m5-5H6"
                        />
                      </svg>
                    </button>
                    <button className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 border-2 border-white/20 text-white rounded-full font-semibold hover:bg-white/10 transition-all duration-300 backdrop-blur-sm flex items-center justify-center">
                      <span>Download Brochure</span>
                      <svg
                        className="w-4 h-4 sm:w-5 sm:h-5 ml-2"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                        />
                      </svg>
                    </button>
                  </div>

                  {/* Stats */}
                  <div className="mt-8 sm:mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
                    {[
                      { label: "Years of Excellence", value: "60+" },
                      { label: "Students", value: "12,000+" },
                      { label: "Courses", value: "30+" },
                      { label: "Placement Rate", value: "95%" },
                    ].map((stat, index) => (
                      <div
                        key={index}
                        className="bg-white/5 backdrop-blur-sm rounded-lg p-3 sm:p-4 text-center border border-white/10 hover:bg-white/10 transition-colors"
                      >
                        <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-1">
                          {stat.value}
                        </div>
                        <div className="text-xs sm:text-sm text-blue-200/80">
                          {stat.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-4 sm:bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center animate-bounce">
              <span className="text-blue-200 text-xs sm:text-sm mb-2">
                Scroll to explore
              </span>
              <svg
                className="w-5 h-5 sm:w-6 sm:h-6 text-blue-200"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 14l-7 7m0 0l-7-7m7 7V3"
                />
              </svg>
            </div>
          </header>

          <Suspense fallback={<LoadingSpinner />}>
            <section
              className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-12"
              aria-label="Admission Information"
            >
              <motion.div
                variants={fadeIn}
                initial="initial"
                animate="animate"
                className="bg-white dark:bg-gray-800 shadow-2xl rounded-2xl overflow-hidden backdrop-blur-lg bg-opacity-90 dark:bg-opacity-90"
              >
                <Tab.Group>
                  <div className="border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50">
                    <Tab.List
                      className="flex flex-wrap md:flex-nowrap gap-2 sm:gap-3 p-4 sm:p-6 max-w-5xl mx-auto"
                      role="tablist"
                    >
                      {Object.keys(categories).map((category) => (
                        <Tab
                          key={category}
                          className={({ selected }) =>
                            classNames(
                              "w-full md:w-auto px-6 py-4 text-sm font-medium rounded-xl transition-all duration-300",
                              "focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500",
                              "transform hover:scale-102 hover:shadow-lg",
                              selected
                                ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg"
                                : "bg-white dark:bg-gray-800 text-gray-600 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-gray-700"
                            )
                          }
                          aria-label={`${category} tab`}
                        >
                          {({ selected }) => (
                            <motion.span
                              initial={false}
                              animate={{ scale: selected ? 1.05 : 1 }}
                              transition={{ duration: 0.2 }}
                            >
                              {category}
                            </motion.span>
                          )}
                        </Tab>
                      ))}
                    </Tab.List>
                  </div>

                  <div className="flex flex-col lg:flex-row">
                    <div className="lg:w-3/4">
                      <Tab.Panels className="p-4 sm:p-6">
                        {Object.values(categories).map((posts, idx) => (
                          <Tab.Panel
                            key={idx}
                            className={classNames(
                              "rounded-xl focus:outline-none",
                              "ring-white/60 ring-offset-2 ring-offset-blue-400"
                            )}
                            role="tabpanel"
                          >
                            <motion.div
                              variants={staggerContainer}
                              initial="initial"
                              animate="animate"
                              className="space-y-8"
                            >
                              {posts.map((post) => (
                                <motion.div
                                  key={post.title}
                                  variants={fadeIn}
                                  className="space-y-4 sm:space-y-6 bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-4 sm:p-8"
                                >
                                  <div className="border-l-4 border-blue-500 pl-6">
                                    <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 dark:from-blue-400 dark:to-blue-600 bg-clip-text text-transparent">
                                      {post.title}
                                    </h2>
                                  </div>
                                  <motion.div
                                    className="prose prose-blue max-w-none dark:prose-invert"
                                    whileHover={{ scale: 1.01 }}
                                    transition={{ duration: 0.2 }}
                                  >
                                    {post.content}
                                  </motion.div>
                                </motion.div>
                              ))}
                            </motion.div>
                          </Tab.Panel>
                        ))}
                      </Tab.Panels>
                    </div>

                    <div className="lg:w-1/4 p-4 sm:p-6">
                      <div className="sticky top-4">
                        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
                          <div className="p-4 bg-gradient-to-r from-blue-600 to-blue-700">
                            <h3 className="text-lg font-semibold text-white">
                              Admission Brochures
                            </h3>
                          </div>
                          <div className="divide-y divide-gray-200 dark:divide-gray-700 max-h-[600px] overflow-y-auto">
                            {[
                              {
                                title:
                                  "Admission Brochure MET-PhD January Session (2024-25)",
                                link: "https://mmmut.ac.in/pdf/BrochureInternationalStudentsJan2024-25.pdf",
                              },
                              {
                                title:
                                  "Admission Brochure for International Students (2024-25)",
                                link: "https://mmmut.ac.in/pdf/BrochureInternationalStudents2024-25.pdf",
                              },
                              {
                                title: "Admission Brochure for PhD (2024-25)",
                                link: "https://mmmut.ac.in/pdf/MET-PhD-2024.pdf",
                              },
                              {
                                title:
                                  "Admission Brochure for M.Sc programme 2024-25",
                                link: "https://mmmut.ac.in/pdf/M.Sc_InformationBrochure.pdf",
                              },
                              {
                                title:
                                  "Admission Brochure for M.Tech Programme 2024-25",
                                link: "https://mmmut.ac.in/pdf/M.Tech_InformationBrochure.pdf",
                              },
                              {
                                title:
                                  "Admission Brochure for MBA & MCA 2024-25",
                                link: "https://mmmut.ac.in/pdf/MBA&MCA_InformationBrochure.pdf",
                              },
                              {
                                title: "Undergraduate Admission Brochure-2024",
                                link: "https://mmmut.ac.in/pdf/AdmissionBrochureUG-2024-25.pdf",
                              },
                            ].map((brochure, index) => (
                              <motion.a
                                key={index}
                                href={brochure.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block p-4 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                                whileHover={{ x: 4 }}
                                transition={{ duration: 0.2 }}
                              >
                                <div className="flex items-center">
                                  <div className="flex-shrink-0">
                                    <svg
                                      className="h-5 w-5 text-blue-500"
                                      fill="none"
                                      viewBox="0 0 24 24"
                                      stroke="currentColor"
                                    >
                                      <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                                      />
                                    </svg>
                                  </div>
                                  <div className="ml-3">
                                    <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                                      {brochure.title}
                                    </p>
                                    <p className="text-xs text-blue-500 mt-1">
                                      Download PDF
                                    </p>
                                  </div>
                                </div>
                              </motion.a>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Tab.Group>
              </motion.div>
            </section>

            {/* Quick Info Cards with semantic HTML */}
            <section
              aria-label="Important Information"
              className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pb-6 sm:pb-12"
            >
              <motion.div
                variants={staggerContainer}
                initial="initial"
                animate="animate"
                className="mt-6 sm:mt-12 grid grid-cols-1 gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3"
              >
                {[
                  {
                    title: "Important Dates",
                    icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2",
                    content: (
                      <>
                        JEE Main Session 1: Jan 22 - Jan 31, 2025
                        <br />
                        JEE Main Session 2: Apr 1 - Apr 8, 2025
                      </>
                    ),
                  },
                  {
                    title: "Counselling Fee",
                    icon: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
                    content: (
                      <>
                        Registration Fee: ₹2,500
                        <br />
                        Online Payment Accepted
                      </>
                    ),
                  },
                  {
                    title: "Help Desk",
                    icon: "M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
                    content: (
                      <>
                        Email: admissions@mmmut.ac.in
                        <br />
                        Mon-Fri, 10:00 AM - 5:00 PM
                      </>
                    ),
                  },
                ].map((card, index) => (
                  <motion.div
                    key={index}
                    variants={cardHover}
                    initial="rest"
                    whileHover="hover"
                    className="bg-white dark:bg-gray-800 overflow-hidden shadow-lg rounded-xl backdrop-blur-lg bg-opacity-90 dark:bg-opacity-90 border border-gray-200 dark:border-gray-700"
                  >
                    <div className="p-4 sm:p-6">
                      <div className="flex items-center">
                        <div className="flex-shrink-0">
                          <div className="p-3 bg-blue-50 dark:bg-blue-900/30 rounded-lg">
                            <svg
                              className="h-6 w-6 text-blue-600 dark:text-blue-400"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d={card.icon}
                              />
                            </svg>
                          </div>
                        </div>
                        <div className="ml-4">
                          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                            {card.title}
                          </h3>
                          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                            {card.content}
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </section>
          </Suspense>
        </div>
      </div>

      {/* Add Schema.org structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "EducationalOrganization",
            name: "Madan Mohan Malaviya University of Technology",
            alternateName: "MMMUT",
            url: "https://www.mmmut.ac.in",
            logo: "https://www.mmmut.ac.in/images/logo.png", // Update with actual logo URL
            sameAs: [
              "https://www.facebook.com/mmmut.ac.in", // Add actual social media URLs
              "https://twitter.com/mmmut_gorakhpur",
            ],
            address: {
              "@type": "PostalAddress",
              streetAddress: "Gorakhpur-Deoria Road",
              addressLocality: "Gorakhpur",
              addressRegion: "Uttar Pradesh",
              postalCode: "273010",
              addressCountry: "IN",
            },
            offers: {
              "@type": "Offer",
              category: "Admission",
              availability: "https://schema.org/InStock",
              description: "B.Tech Admission 2024 through JEE Main and UPCET",
            },
          }),
        }}
      />
      <ScrollToTop />
    </ErrorBoundary>
  );
};

export default AdmissionPage;
