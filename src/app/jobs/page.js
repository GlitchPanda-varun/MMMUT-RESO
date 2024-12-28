"use client";
import { Tabs, Tab } from "@nextui-org/react";
import { usePathname } from "next/navigation";
import JobCard from "../.././jobsComponent/JobCard";
import { useEffect, useState } from "react";
import Link from "next/link";
import { RingLoader } from "react-spinners";
import Head from "next/head";

// Add metadata for SEO
const metadata = {
  title: "Job Opportunities at MMMUT | Internships & Full-time Positions",
  description:
    "Explore career opportunities, internships, and full-time positions for MMMUT students. Find jobs across multiple batches and domains.",
  keywords:
    "MMMUT jobs, internships, campus placements, engineering jobs, tech jobs, MMMUT careers",
};

function generateJobPostingSchema(jobs) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: jobs.map((job, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "JobPosting",
        title: job.title,
        datePosted: job.datePosted,
        description: job.description,
        employmentType: job.type,
        hiringOrganization: {
          "@type": "Organization",
          name: job.company,
          sameAs: job.companyUrl,
        },
        jobLocation: {
          "@type": "Place",
          address: {
            "@type": "PostalAddress",
            addressCountry: "IN",
          },
        },
        applicantLocationRequirements: {
          "@type": "Country",
          name: "IN",
        },
      },
    })),
  };
}

export default function JobOpportunities() {
  const [loading, setLoading] = useState(true); // Add loading state
  const fetchDataAndStore = async () => {
    try {
      const response = await fetch(
        "https://backend.mmmut.xyz/api/admin/getjobs/:id"
      );
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      const result = await response.json();
      const data = result.jobs;
      const transformedData = data.map((item) => ({
        ...item,
        batch: item.batch.split(" ").map((batch) => batch.trim()),
      }));
      localStorage.setItem("jobsData", JSON.stringify(transformedData));
      return transformedData;
    } catch (error) {
      console.error("Error fetching or processing data:", error);
      return [];
    } finally {
      setLoading(false); // Set loading to false after data fetch
    }
  };

  const pathname = usePathname();
  const [selectedBatch, setSelectedBatch] = useState("All");
  const [selectedOrder, setSelectedOrder] = useState("Recent");
  const [allJobs, setAllJobs] = useState([]);

  useEffect(() => {
    const storedData = localStorage.getItem("jobsData");
    if (storedData) {
      const parsedData = JSON.parse(storedData);
      setAllJobs(parsedData);
      setLoading(false); // Set loading to false if data is found in local storage
    } else {
      fetchDataAndStore().then((data) => setAllJobs(data));
    }
  }, []);

  const handleBatchChange = (event) => {
    setSelectedBatch(event.target.value);
  };

  const handleOrderChange = (event) => {
    setSelectedOrder(event.target.value);
  };

  const filteredData =
    selectedBatch === "All"
      ? allJobs
      : allJobs.filter((item) => item.batch.includes(selectedBatch));

  const sortedData = [...filteredData];
  if (selectedOrder === "Recent") {
    sortedData.sort((a, b) => new Date(b.datePosted) - new Date(a.datePosted));
  } else if (selectedOrder === "Oldest") {
    sortedData.sort((a, b) => new Date(a.datePosted) - new Date(b.datePosted));
  }

  return (
    <>
      <Head>
        <title>{metadata.title}</title>
        <meta name="description" content={metadata.description} />
        <meta name="keywords" content={metadata.keywords} />

        {/* Open Graph tags for social sharing */}
        <meta property="og:title" content={metadata.title} />
        <meta property="og:description" content={metadata.description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://mmmut.xyz/jobs" />

        {/* Twitter Card tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={metadata.title} />
        <meta name="twitter:description" content={metadata.description} />

        {/* Additional SEO meta tags */}
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://mmmut.xyz/jobs" />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(generateJobPostingSchema(sortedData)),
          }}
        />
      </Head>

      <main className="min-h-screen bg-black text-white -z-10">
        <header className="sticky top-0 w-full pt-12 py-4 bg-black/90 backdrop-blur-lg z-50">
          <div className="container mx-auto px-6 md:px-20 lg:px-12">
            {/* Semantic heading structure */}
            <h1 className="text-3xl font-bold leading-9 tracking-tight py-6 pt-6 text-center text-white sm:text-4xl sm:leading-10">
              Job Opportunities
            </h1>
            <p className="text-gray-400 text-center mb-6">
              Find internships, full-time positions, and hackathon opportunities
            </p>

            {/* Improved navigation structure */}
            <nav
              aria-label="Job Categories"
              className="text-white rounded bg-[#1f2c41] w-full"
            >
              <Tabs
                aria-label="Job Category Navigation"
                defaultSelectedKey={"alljobs"}
                selectedKey={pathname}
                className="bg-[#1f2c41] rounded-t-md"
              >
                <Tab
                  as={Link}
                  className={`text-white transition duration-300 ease-in-out transform hover:bg-[#121f35] ${
                    pathname === "/jobs" ? "bg-[#121f35]" : "bg-[#1f2c41]"
                  }`}
                  key="alljobs"
                  title="All Jobs"
                  href="/jobs"
                >
                  All Jobs
                </Tab>
                <Tab
                  as={Link}
                  className={`text-white transition duration-300 ease-in-out transform hover:bg-[#121f35] ${
                    pathname === "/jobs/intern"
                      ? "bg-[#121f35]"
                      : "bg-[#1f2c41]"
                  }`}
                  key="intern"
                  title="Intern"
                  href="/jobs/intern"
                >
                  Intern
                </Tab>
                <Tab
                  as={Link}
                  className={`text-white transition duration-300 ease-in-out transform hover:bg-[#121f35] ${
                    pathname === "/jobs/fulltime"
                      ? "bg-[#121f35]"
                      : "bg-[#1f2c41]"
                  }`}
                  key="fulltime"
                  title="Full Time"
                  href="/jobs/fulltime"
                >
                  Full Time
                </Tab>
                <Tab
                  as={Link}
                  className={`text-white transition duration-300 ease-in-out transform hover:bg-[#121f35] ${
                    pathname === "/jobs/hackathon"
                      ? "bg-[#121f35]"
                      : "bg-[#1f2c41]"
                  }`}
                  key="hackathon"
                  title="Hackathon"
                  href="/jobs/hackathon"
                >
                  Hackathon
                </Tab>
              </Tabs>
            </nav>

            {/* Improved filter controls */}
            <div className="w-full h-0.5 bg-slate-700 my-2"></div>
            <div
              className="flex gap-2 text-white"
              role="search"
              aria-label="Job filters"
            >
              <label className="sr-only" htmlFor="batch-select">
                Select Batch
              </label>
              <select
                id="batch-select"
                className="p-2 rounded px-3 bg-[#1f2c41] text-white transition duration-300 ease-in-out transform hover:bg-[#121f35]"
                value={selectedBatch}
                onChange={handleBatchChange}
              >
                <option disabled>Select Batch</option>
                {[2020, 2021, 2022, 2023, 2024, 2025, 2026, 2027, "All"].map(
                  (year) => (
                    <option key={year} value={year}>
                      {year}
                    </option>
                  )
                )}
              </select>

              <label className="sr-only" htmlFor="order-select">
                Sort Order
              </label>
              <select
                id="order-select"
                className="p-2 rounded bg-[#1f2c41] text-white transition duration-300 ease-in-out transform hover:bg-[#121f35]"
                value={selectedOrder}
                onChange={handleOrderChange}
              >
                <option value="Recent">Most Recent</option>
                <option value="Oldest">Oldest First</option>
              </select>
            </div>

            {/* Main content with proper ARIA roles */}
            <main className="w-full mt-4" role="main" aria-label="Job Listings">
              {loading ? (
                <div
                  className="flex justify-center items-center h-full"
                  role="status"
                  aria-label="Loading jobs"
                >
                  <RingLoader color="#ffffff" loading={loading} size={50} />
                  <span className="sr-only">Loading jobs...</span>
                </div>
              ) : (
                <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-4">
                  {sortedData.map((job, index) => (
                    <article key={index} className="h-full">
                      <JobCard data={job} />
                    </article>
                  ))}
                </div>
              )}
            </main>
          </div>
        </header>
      </main>
    </>
  );
}
