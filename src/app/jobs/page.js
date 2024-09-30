"use client";
import { Tabs, Tab } from "@nextui-org/react";
import { usePathname } from "next/navigation";
import JobCard from "@/jobsComponent/JobCard";
import { useEffect, useState } from "react";
import Link from "next/link";
import { RingLoader } from "react-spinners"; // Import RingLoader
import Navbar from "@/components/web/Navbar";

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
      <div className="sticky top-0 w-full h-full pt-12 py-4 bg-black text-white">
        <div className="container mx-auto px-6 pb-24 md:px-20 lg:px-12">
          <h1 className="text-3xl font-bold leading-9 tracking-tight py-6 pt-6 text-center text-white sm:text-4xl sm:leading-10 main-content pt-16">
            All Jobs
          </h1>
          <div className="text-white rounded bg-[#1f2c41] w-full">
            <Tabs
              aria-label="Options"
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
                  pathname === "/jobs/intern" ? "bg-[#121f35]" : "bg-[#1f2c41]"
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
          </div>
          <div className="w-full h-0.5 bg-slate-700 my-2"></div>
          <div className="flex gap-2 text-white">
            <select
              className="p-2 rounded px-3 bg-[#1f2c41] text-white transition duration-300 ease-in-out transform hover:bg-[#121f35]"
              value={selectedBatch}
              onChange={handleBatchChange}
            >
              <option disabled>Batch</option>
              <option>2020</option>
              <option>2021</option>
              <option>2022</option>
              <option>2023</option>
              <option>2024</option>
              <option>2025</option>
              <option>2026</option>
              <option>2027</option>
              <option>All</option>
            </select>
            <select
              className="p-2 rounded bg-[#1f2c41] text-white transition duration-300 ease-in-out transform hover:bg-[#121f35]"
              defaultValue={"Recent"}
              onChange={handleOrderChange}
            >
              <option disabled>Order</option>
              <option>Recent</option>
              <option>Oldest</option>
            </select>
          </div>
          <div className="w-full mt-4 gap-4 grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1">
            {loading ? (
              <div className="flex justify-center items-center h-full">
                <RingLoader
                  className="justify-center flex-1 flex items-center"
                  color="#ffffff"
                  loading={loading}
                  size={50}
                />{" "}
                {/* Loader Display */}
              </div>
            ) : (
              sortedData.map((job, index) => <JobCard key={index} data={job} />)
            )}
          </div>
        </div>
      </div>
    </>
  );
}
