"use client";
import { Tabs, Tab } from "@nextui-org/react";
import { usePathname } from "next/navigation";
import JobCard from "../../../jobsComponent/JobCard";
import { useEffect, useState, useCallback } from "react";
import Link from "next/link";

export default function JobOpportunitiesSlug() {
  const [fulltimeJobs, setFulltimeJobs] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);
  const [selectedBatch, setSelectedBatch] = useState("All");
  const [selectedOrder, setSelectedOrder] = useState("Recent");
  const pathname = usePathname();

  useEffect(() => {
    const storedData = localStorage.getItem("jobsData");
    if (storedData) {
      const jobs = JSON.parse(storedData);
      const fulltimeJobs = jobs.filter((job) => job.serviceType === "Fulltime");
      setFulltimeJobs(fulltimeJobs);
      setFilteredJobs(fulltimeJobs);
    } else {
      setFulltimeJobs([]);
      setFilteredJobs([]);
      console.error("No data found in local storage.");
    }
  }, []);

  const filterAndSortJobs = useCallback(() => {
    const filteredSortedData = fulltimeJobs
      .filter(
        (item) => selectedBatch === "All" || item.batch.includes(selectedBatch)
      )
      .sort((a, b) =>
        selectedOrder === "Recent"
          ? new Date(b.datePosted) - new Date(a.datePosted)
          : new Date(a.datePosted) - new Date(b.datePosted)
      );
    setFilteredJobs(filteredSortedData);
  }, [selectedBatch, selectedOrder, fulltimeJobs]);

  useEffect(() => {
    filterAndSortJobs();
  }, [filterAndSortJobs]);

  const handleBatchChange = (event) => {
    setSelectedBatch(event.target.value);
  };

  const handleOrderChange = (event) => {
    setSelectedOrder(event.target.value);
  };

  return (
    <div className="sticky top-0 w-full h-full pt-12 py-4 bg-black text-white">
      <div className="container mx-auto px-6 pb-24 md:px-20 lg:px-12">
        <h1 className="text-3xl font-bold leading-9 pt-6 py-6 tracking-tight text-center sm:text-4xl sm:leading-10">
          Full Time
        </h1>
        <div className="w-full bg-[#1f2c41] rounded-t-md">
          <Tabs
            aria-label="Options"
            defaultSelectedKey={"alljobs"}
            selectedKey={pathname}
            className="bg-[#1f2c41]"
          >
            <Tab
              as={Link}
              className={`text-white transition duration-300 ease-in-out transform hover:scale-105 ${
                pathname === "/jobs" ? "bg-[#1a2534]" : "bg-[#1f2c41]"
              }`}
              key="alljobs"
              title="All Jobs"
              href="/jobs"
            >
              All Jobs
            </Tab>
            <Tab
              as={Link}
              className={`text-white transition duration-300 ease-in-out transform hover:scale-105 ${
                pathname === "/jobs/intern" ? "bg-[#1a2534]" : "bg-[#1f2c41]"
              }`}
              key="intern"
              title="Intern"
              href="/jobs/intern"
            >
              Intern
            </Tab>
            <Tab
              as={Link}
              className={`text-white transition duration-300 ease-in-out transform hover:scale-105 ${
                pathname === "/jobs/fulltime" ? "bg-[#1a2534]" : "bg-[#1f2c41]"
              }`}
              key="fulltime"
              title="Full Time"
              href="/jobs/fulltime"
            >
              Full Time
            </Tab>
            <Tab
              as={Link}
              className={`text-white transition duration-300 ease-in-out transform hover:scale-105 ${
                pathname === "/jobs/hackathon" ? "bg-[#1a2534]" : "bg-[#1f2c41]"
              }`}
              key="hackathon"
              title="Hackathon"
              href="/jobs/hackathon"
            >
              Hackathon
            </Tab>
          </Tabs>
        </div>
        <div className="w-full h-0.5 bg-gray-700 my-2"></div>
        <div className="flex gap-2">
          <select
            className="p-2 rounded px-3 bg-[#1f2c41] text-white transition duration-300 ease-in-out transform hover:scale-105 hover:bg-[#1a2534]"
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
            className="p-2 rounded bg-[#1f2c41] text-white transition duration-300 ease-in-out transform hover:scale-105 hover:bg-[#1a2534]"
            defaultValue={"Recent"}
            onChange={handleOrderChange}
          >
            <option disabled>Order</option>
            <option>Recent</option>
            <option>Oldest</option>
          </select>
        </div>
        <div className="w-full mt-4 gap-4 grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1">
          {filteredJobs.map((job, index) => (
            <div key={index} className=" rounded p-4">
              <JobCard data={job} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
