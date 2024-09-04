import PlacementBarChart from "@/components/ui/chart";
import PlacementTable from "@/components/ui/table";
import CompanyCard from "@/components/ui/companyCard";
import "../../app/globals.css";
import axios from "axios";
import { Helmet } from "react-helmet";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

const Stats = ({ data }) => {
  const [selectedBranch, setSelectedBranch] = useState("All");
  const [selectedSession, setSelectedSession] = useState("2021-22");

  const handleBranchChange = (event) => {
    setSelectedBranch(event.target.value);
  };

  const handleSessionChange = (event) => {
    setSelectedSession(event.target.value);
  };

  const filteredCompanyData =
    selectedBranch === "All"
      ? data.company
      : data.company.filter(
          (company) =>
            company[`${selectedBranch.toLowerCase()}_boys`] !== "0" ||
            company[`${selectedBranch.toLowerCase()}_girls`] !== "0"
        );

  return (
    <>
      <nav className="w-full shadow-lg bg-gray-700 bg-opacity-90 backdrop-filter backdrop-blur-lg bg-gradient-to-r from-gray-600 via-gray-700 to-gray-800 px-6 py-4 lg:px-10 flex justify-between items-center h-16">
        <Link href="/" className="flex items-center gap-1">
          <Image
            src="https://i.postimg.cc/wxPhqSMZ/logo.png"
            width={72}
            height={72}
            alt="MMMUT_LOGO"
            className="max-sm:size-20 p-1"
          />
          <p className="text-[25px] font-extrabold text-white">MMMUT RESO</p>
        </Link>
      </nav>

      <Helmet>
        <title>MMMUT Placement Stats</title>
        <meta name="description" content="Placements MMMUT" />
      </Helmet>

      <div className="container mx-auto my-8">
        <h1 className="text-3xl font-bold mb-8 text-center">
          Placement Statistics
        </h1>

        {/* Select Session Dropdown */}
        <div className="mb-4 text-center">
          <label htmlFor="session" className="mr-2 font-semibold">
            Select Session:
          </label>
          <select
            id="session"
            value={selectedSession}
            onChange={handleSessionChange}
            className="border border-gray-300 rounded-lg p-2"
          >
            <option value="2021-22">2021-22</option>
            <option value="2022-23">2022-23</option>
          </select>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 mb-8">
          <div className="flex-1 border border-gray-300 rounded-lg shadow-lg p-4">
            <h2 className="text-xl font-semibold mb-4">Placement by Branch</h2>
            <PlacementBarChart data={data.report} />
          </div>

          <div className="flex-1 border border-gray-300 rounded-lg shadow-lg p-4">
            <h2 className="text-xl font-semibold mb-4">Placement Data Table</h2>
            <PlacementTable data={data} />
          </div>
        </div>

        <div className="border border-gray-300 rounded-lg shadow-lg p-4">
          <h2 className="text-xl font-semibold mb-4">
            Companies and Placement Details
          </h2>

          <div className="mb-4">
            <label htmlFor="branch" className="mr-2 font-semibold">
              Filter by Branch:
            </label>
            <select
              id="branch"
              value={selectedBranch}
              onChange={handleBranchChange}
              className="border border-gray-300 rounded-lg p-2"
            >
              <option value="All">All</option>
              <option value="CSE">CSE</option>
              <option value="ECE">ECE</option>
              <option value="EE">EE</option>
              <option value="ME">ME</option>
              <option value="CE">CE</option>
              <option value="CHE">CHE</option>
              <option value="MCA">MCA</option>
              <option value="MTech">MTech</option>
              <option value="BBA/MBA">BBA/MBA</option>
            </select>
          </div>

          <div className="flex overflow-x-auto space-x-4 py-2">
            {filteredCompanyData.map((company, index) => (
              <CompanyCard key={index} company={company} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

// SSR starts here
export const getServerSideProps = async (context) => {
  const selectedSession = "2021-22"; // You can get this dynamically if needed
  const { data } = await axios.get(
    `https://mmmut-reso-placement-server.vercel.app/api/placement?session=${selectedSession}`
  );
  return {
    props: { data },
  };
};

export default Stats;
