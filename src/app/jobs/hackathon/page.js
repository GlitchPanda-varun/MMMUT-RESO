
'use client'
import { Tabs, Tab } from "@nextui-org/react";
import { usePathname } from "next/navigation";
import JobCard from "@/jobsComponent/JobCard";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function JobOpportunitiesSlug() {
    const [internJobs, setInternJobs] = useState([]);
    const [filteredJobs, setFilteredJobs] = useState([]);
    const [selectedBatch, setSelectedBatch] = useState("All");
    const [selectedOrder, setSelectedOrder] = useState("Recent");
    const pathname = usePathname();

    useEffect(() => {
        const storedData = localStorage.getItem('jobsData');
        if (storedData) {
            const jobs = JSON.parse(storedData);
            const internJobs = jobs.filter(job => job.serviceType === "Hackathon");
            setInternJobs(internJobs);
            setFilteredJobs(internJobs);
        } else {
            console.error('No data found in local storage.');
        }
    }, []);

    useEffect(() => {
        filterAndSortJobs();
    }, [selectedBatch, selectedOrder, internJobs]);

    const filterAndSortJobs = () => {
        let filteredData = selectedBatch === "All" ? internJobs : internJobs.filter(item => item.batch.includes(selectedBatch));
        
        const sortedData = filteredData.slice();
        if (selectedOrder === "Recent") {
            sortedData.sort((a, b) => new Date(b.datePosted) - new Date(a.datePosted));
        } else if (selectedOrder === "Oldest") {
            sortedData.sort((a, b) => new Date(a.datePosted) - new Date(b.datePosted));
        }
        
        setFilteredJobs(sortedData);
    };

    const handleBatchChange = (event) => {
        setSelectedBatch(event.target.value);
    };

    const handleOrderChange = (event) => {
        setSelectedOrder(event.target.value);
    };

    return (
        <div className="w-full h-full text-black ">
            <div className="md:px-20 mx-auto container w-screen px-6 pb-24 lg:px-12">
                
                <h1 className="text-3xl font-bold leading-9 tracking-tight text-center text-gray-900 sm:text-4xl sm:leading-10">Hackathon</h1>
                <div className="text-white rounded bg-[#1f2c41] w-full">
                <Tabs aria-label="Options" defaultSelectedKey={"alljobs"} selectedKey={pathname}>
                    <Tab as={Link} className="bg-[#1f2c41] rounded transition duration-300 ease-in-out transform hover:scale-105 hover:bg-[#121f35]" key="alljobs" title="All Jobs" href="/jobs"></Tab>
                    <Tab as={Link} className="bg-[#1f2c41] rounded transition duration-300 ease-in-out transform hover:scale-105 hover:bg-[#121f35]"key="intern" title="Intern" href="/jobs/intern"></Tab>
                    <Tab as={Link} className="bg-[#1f2c41] rounded transition duration-300 ease-in-out transform hover:scale-105 hover:bg-[#121f35]"key="fulltime" title="Full Time" href="/jobs/fulltime"></Tab>
                    <Tab as={Link} className="bg-[#1f2c41] rounded transition duration-300 ease-in-out transform hover:scale-105 hover:bg-[#121f35]"key="hackathon" title="Hackathon" href="/jobs/hackathon"></Tab>
                </Tabs>
                </div>
                <div className="w-full h-0.5 bg-slate-700 my-2 "></div>
                <div className="flex gap-2 text-white">
                    <select className="p-2 rounded px-3 bg-[#1f2c41] transition duration-300 ease-in-out transform hover:scale-105 hover:bg-[#121f35]" value={selectedBatch} onChange={handleBatchChange} >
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
                    <select className="p-2 rounded  bg-[#1f2c41] transition duration-300 ease-in-out transform hover:scale-105 hover:bg-[#121f35]" defaultValue={"Recent"} onChange={handleOrderChange}>
                        <option disabled>Order</option>
                        <option>Recent</option>
                        <option>Oldest</option>
                    </select>
                </div>
                <div className="w-full mt-4 gap-4 grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1">
                    {filteredJobs.map((job, index) => (
                        <JobCard key={index} data={job} />
                    ))}
                </div>
            </div>
        </div>
    );
}

