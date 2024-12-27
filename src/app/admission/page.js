"use client";
import React, { useState, Suspense } from "react";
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

const AdmissionPage = () => {
  const [categories] = useState({
    "Admission Process": [
      {
        title: "MMMUT Admission Process",
        content: (
          <div className="space-y-4">
            <p>
              Admission to B.Tech programs at MMMUT Gorakhpur is done through:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>JEE Main score for 85% State quota seats</li>
              <li>UPCET score for 15% Management quota seats</li>
              <li>Domicile of Uttar Pradesh is mandatory for State quota</li>
              <li>Counselling is conducted by UPTU/AKTU</li>
            </ul>
          </div>
        ),
      },
    ],
    "Courses & Seats": [
      {
        title: "Available Programs",
        content: (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
              <thead className="bg-gray-50 dark:bg-gray-800">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Branch
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Total Seats
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200 dark:bg-gray-900 dark:divide-gray-700">
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap">
                    Computer Science and Engineering
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">180</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap">
                    Information Technology
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">180</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap">
                    Electronics & Communication
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">180</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap">
                    Electrical Engineering
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">180</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap">
                    Mechanical Engineering
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">180</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap">
                    Civil Engineering
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">180</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap">
                    Chemical Engineering
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">60</td>
                </tr>
              </tbody>
            </table>
          </div>
        ),
      },
    ],
    "Cutoff & Ranking": [
      {
        title: "Previous Year Cutoffs",
        content: (
          <div className="space-y-4">
            <h3 className="font-semibold text-lg mb-2">
              JEE Main 2023 Opening & Closing Ranks (General Category)
            </h3>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                <thead className="bg-gray-50 dark:bg-gray-800">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      Branch
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      Opening Rank
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      Closing Rank
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200 dark:bg-gray-900 dark:divide-gray-700">
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap">
                      Computer Science and Engineering
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">15,000</td>
                    <td className="px-6 py-4 whitespace-nowrap">25,000</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap">
                      Information Technology
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">22,000</td>
                    <td className="px-6 py-4 whitespace-nowrap">35,000</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap">
                      Electronics & Communication
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">35,000</td>
                    <td className="px-6 py-4 whitespace-nowrap">45,000</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        ),
      },
    ],
    "Counselling Process": [
      {
        title: "MMMUT Counselling Steps",
        content: (
          <div className="space-y-4">
            <div className="bg-blue-100 dark:bg-gray-700 p-6 rounded-lg shadow-md">
              <h3 className="font-semibold text-xl mb-4 text-blue-800 dark:text-blue-200">
                Counselling Process Steps:
              </h3>
              <ol className="list-decimal pl-5 space-y-2 text-gray-800 dark:text-gray-300">
                <li>Registration and Fee Payment</li>
                <li>Document Verification</li>
                <li>Choice Filling and Locking</li>
                <li>Seat Allotment</li>
                <li>Fee Payment for Allotted Seat</li>
                <li>Reporting at Institute</li>
              </ol>
            </div>
            <div className="mt-6">
              <h4 className="font-semibold text-lg mb-2 text-gray-800 dark:text-gray-200">
                Required Documents:
              </h4>
              <ul className="list-disc pl-5 space-y-1 text-gray-800 dark:text-gray-300">
                <li>JEE Main Score Card</li>
                <li>Class 10th and 12th Mark sheets</li>
                <li>Category Certificate (if applicable)</li>
                <li>Domicile Certificate</li>
                <li>Character Certificate</li>
                <li>Transfer Certificate</li>
                <li>Migration Certificate</li>
                <li>Medical Certificate</li>
                <li>Gap Year Affidavit (if applicable)</li>
              </ul>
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

      <main role="main" aria-label="MMMUT Admission Information">
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
          {/* Hero Section with semantic HTML */}
          <header
            role="banner"
            className="bg-gradient-to-r from-blue-600 to-blue-800 dark:from-blue-900 dark:to-blue-950"
          >
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="max-w-7xl mx-auto py-20 px-4 sm:px-6 lg:px-8">
                <div className="text-center space-y-6">
                  <h1 className="text-5xl font-extrabold text-white sm:text-6xl md:text-7xl tracking-tight">
                    MMMUT Admission 2024
                  </h1>
                  <p className="mt-3 max-w-md mx-auto text-lg text-blue-100 sm:text-xl md:mt-5 md:text-2xl md:max-w-3xl">
                    Complete guide for admission to Madan Mohan Malaviya
                    University of Technology, Gorakhpur
                  </p>
                </div>
              </div>
            </motion.div>
          </header>

          <Suspense fallback={<LoadingSpinner />}>
            <section
              className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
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
                      className="flex flex-wrap md:flex-nowrap gap-2 p-4 max-w-5xl mx-auto"
                      role="tablist"
                    >
                      {Object.keys(categories).map((category) => (
                        <Tab
                          key={category}
                          className={({ selected }) =>
                            classNames(
                              "w-full md:w-auto px-6 py-3 text-sm font-medium rounded-lg transition-all duration-200",
                              "focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500",
                              "transform hover:scale-105 active:scale-95",
                              selected
                                ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg"
                                : "bg-white dark:bg-gray-800 text-gray-600 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-gray-700"
                            )
                          }
                          aria-label={`${category} tab`}
                        >
                          {category}
                        </Tab>
                      ))}
                    </Tab.List>
                  </div>

                  <Tab.Panels className="p-6">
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
                              className="space-y-6 hover:shadow-lg rounded-xl transition-shadow duration-300 p-4"
                            >
                              <div className="border-l-4 border-blue-500 pl-4">
                                <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 dark:from-blue-400 dark:to-blue-600 bg-clip-text text-transparent">
                                  {post.title}
                                </h2>
                              </div>
                              <div className="prose prose-blue max-w-none dark:prose-invert">
                                {post.content}
                              </div>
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
              className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12"
            >
              <motion.div
                variants={staggerContainer}
                initial="initial"
                animate="animate"
                className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
              >
                {[
                  {
                    title: "Important Dates",
                    icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2",
                    content: (
                      <>
                        Application Start: June 2024
                        <br />
                        Last Date: July 2024
                      </>
                    ),
                  },
                  {
                    title: "Contact Info",
                    icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4",
                    content: (
                      <>
                        Admission Office: +91-XXXXXXXXXX
                        <br />
                        Email: admissions@mmmut.ac.in
                      </>
                    ),
                  },
                  {
                    title: "Help Desk",
                    icon: "M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
                    content: (
                      <>
                        Available Mon-Fri
                        <br />
                        10:00 AM - 5:00 PM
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
                    <div className="p-6">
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
      </main>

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
    </ErrorBoundary>
  );
};

export default AdmissionPage;
