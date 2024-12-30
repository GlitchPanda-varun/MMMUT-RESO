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
          {/* Hero Section with semantic HTML */}
          <header
            role="banner"
            className="bg-gradient-to-r from-blue-800 via-blue-600 to-blue-900 relative overflow-hidden"
          >
            {/* Add animated background elements */}
            <div className="absolute inset-0">
              <div className="absolute inset-0 bg-[url('/images/mmmut-campus.jpg')] opacity-10 bg-cover bg-center" />
              <div className="absolute inset-0 bg-gradient-to-r from-blue-800/90 via-blue-600/90 to-blue-900/90" />
            </div>

            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="relative" // Add relative positioning
            >
              <div className="max-w-7xl mx-auto py-12 sm:py-24 px-4 sm:px-6 lg:px-8">
                {" "}
                {/* Increased padding */}
                <div className="text-center space-y-4 sm:space-y-8">
                  {" "}
                  {/* Increased spacing */}
                  <h1 className="text-5xl font-extrabold text-white sm:text-6xl md:text-7xl tracking-tight">
                    <span className="block">MMMUT Admission</span>
                    <span className="block text-blue-300">2024-2025</span>
                  </h1>
                  <p className="mt-6 max-w-lg mx-auto text-xl text-blue-100 sm:text-2xl md:mt-8 md:text-3xl md:max-w-3xl">
                    Complete guide for admission to Madan Mohan Malaviya
                    University of Technology, Gorakhpur
                  </p>
                  {/* Add CTA button */}
                  <div className="mt-8">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="inline-flex items-center px-8 py-4 border border-transparent text-lg font-medium rounded-full text-blue-900 bg-white hover:bg-blue-50 transition-colors duration-300"
                    >
                      Apply Now
                      <svg
                        className="ml-2 -mr-1 w-5 h-5"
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
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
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
