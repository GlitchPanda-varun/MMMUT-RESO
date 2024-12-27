"use client";
import { useState } from "react";
import PlacementBarChart from "../../components/web/placement/chart";
import PlacementTable from "../..//components/web/placement/table";
import CompanyCard from "../..//components/web/placement/cardcomponent";

// Import dummy data
const dummyData = {
  "2022-23": {
    report: {
      total_cse_boys: "146",
      total_cse_girls: "47",
      total_cse: "193",
      total_IT_boys: "81",
      total_IT_girls: "20",
      total_IT: "101",
      total_ece_boys: "156",
      total_ece_girls: "43",
      total_ece: "199",
      total_ee_boys: "73",
      total_ee_girls: "16",
      total_ee: "89",
      total_me_boys: "132",
      total_me_girls: "19",
      total_me: "151",
      total_ce_boys: "55",
      total_ce_girls: "31",
      total_ce: "76",
      total_che_boys: "38",
      total_che_girls: "14",
      total_che: "52",
      total_mba_boys: "46",
      total_mba_girls: "25",
      total_mba: "71",
      total_bba_boys: "5",
      total_bba_girls: "1",
      total_bba: "6",
      total_mca_boys: "16",
      total_mca_girls: "5",
      total_mca: "21",
      total_mtech_boys: "5",
      total_mtech_girls: "6",
      total_mtech: "11",
      total_msc_boys: "2",
      total_msc_girls: "1",
      total_msc: "3",
      overall_boys: "753",
      overall_girls: "220",
      overall_placed: "973",
      average_pakage: "7.78",
    },
    company: [
      {
        company_name: "Appventurez Mobitech",
        cse_boys: "12",
        cse_girls: "4",
        IT_boys: "3",
        IT_girls: "0",
        ece_boys: "9",
        ece_girls: "0",
        ee_boys: "0",
        ee_girls: "0",
        me_boys: "0",
        me_girls: "0",
        ce_boys: "0",
        ce_girls: "0",
        che_boys: "0",
        che_girls: "0",
        mba_boys: "0",
        mba_girls: "0",
        bba_boys: "0",
        bba_girls: "0",
        mca_boys: "0",
        mca_girls: "0",
        mtech_boys: "0",
        mtech_girls: "0",
        msc_boys: "0",
        msc_girls: "0",
        total_boys: "24",
        total_girls: "4",
        total_placed: "28",
        salary: "6.00",
      },
      {
        company_name: "Google",
        cse_boys: "8",
        cse_girls: "4",
        IT_boys: "5",
        IT_girls: "2",
        ece_boys: "3",
        ece_girls: "1",
        ee_boys: "0",
        ee_girls: "0",
        me_boys: "0",
        me_girls: "0",
        ce_boys: "0",
        ce_girls: "0",
        che_boys: "0",
        che_girls: "0",
        mba_boys: "0",
        mba_girls: "0",
        bba_boys: "0",
        bba_girls: "0",
        mca_boys: "2",
        mca_girls: "1",
        mtech_boys: "1",
        mtech_girls: "0",
        msc_boys: "0",
        msc_girls: "0",
        total_boys: "19",
        total_girls: "8",
        total_placed: "27",
        salary: "25.00",
      },
      {
        company_name: "Microsoft",
        cse_boys: "6",
        cse_girls: "3",
        IT_boys: "4",
        IT_girls: "2",
        ece_boys: "2",
        ece_girls: "1",
        ee_boys: "0",
        ee_girls: "0",
        me_boys: "0",
        me_girls: "0",
        ce_boys: "0",
        ce_girls: "0",
        che_boys: "0",
        che_girls: "0",
        mba_boys: "0",
        mba_girls: "0",
        bba_boys: "0",
        bba_girls: "0",
        mca_boys: "1",
        mca_girls: "1",
        mtech_boys: "1",
        mtech_girls: "0",
        msc_boys: "0",
        msc_girls: "0",
        total_boys: "14",
        total_girls: "7",
        total_placed: "21",
        salary: "21.50",
      },
    ],
  },
  "2021-22": {
    report: {
      total_cse_boys: "135",
      total_cse_girls: "42",
      total_cse: "177",
      total_IT_boys: "75",
      total_IT_girls: "18",
      total_IT: "93",
      total_ece_boys: "145",
      total_ece_girls: "38",
      total_ece: "183",
      total_ee_boys: "68",
      total_ee_girls: "15",
      total_ee: "83",
      total_me_boys: "125",
      total_me_girls: "16",
      total_me: "141",
      total_ce_boys: "50",
      total_ce_girls: "28",
      total_ce: "78",
      total_che_boys: "35",
      total_che_girls: "12",
      total_che: "47",
      total_mba_boys: "42",
      total_mba_girls: "22",
      total_mba: "64",
      total_bba_boys: "4",
      total_bba_girls: "2",
      total_bba: "6",
      total_mca_boys: "14",
      total_mca_girls: "4",
      total_mca: "18",
      total_mtech_boys: "4",
      total_mtech_girls: "5",
      total_mtech: "9",
      total_msc_boys: "2",
      total_msc_girls: "1",
      total_msc: "3",
      overall_boys: "699",
      overall_girls: "203",
      overall_placed: "902",
      average_pakage: "7.25",
    },
    company: [
      {
        company_name: "Amazon",
        cse_boys: "10",
        cse_girls: "5",
        IT_boys: "6",
        IT_girls: "2",
        ece_boys: "4",
        ece_girls: "2",
        ee_boys: "0",
        ee_girls: "0",
        me_boys: "0",
        me_girls: "0",
        ce_boys: "0",
        ce_girls: "0",
        che_boys: "0",
        che_girls: "0",
        mba_boys: "0",
        mba_girls: "0",
        bba_boys: "0",
        bba_girls: "0",
        mca_boys: "2",
        mca_girls: "1",
        mtech_boys: "1",
        mtech_girls: "0",
        msc_boys: "0",
        msc_girls: "0",
        total_boys: "23",
        total_girls: "10",
        total_placed: "33",
        salary: "20.00",
      },
    ],
  },
  "2020-21": {
    report: {
      total_cse_boys: "120",
      total_cse_girls: "38",
      total_cse: "158",
      total_IT_boys: "65",
      total_IT_girls: "15",
      total_IT: "80",
      total_ece_boys: "130",
      total_ece_girls: "32",
      total_ece: "162",
      total_ee_boys: "58",
      total_ee_girls: "12",
      total_ee: "70",
      total_me_boys: "110",
      total_me_girls: "14",
      total_me: "124",
      total_ce_boys: "40",
      total_ce_girls: "22",
      total_ce: "62",
      total_che_boys: "28",
      total_che_girls: "10",
      total_che: "38",
      total_mba_boys: "35",
      total_mba_girls: "18",
      total_mba: "53",
      total_bba_boys: "3",
      total_bba_girls: "1",
      total_bba: "4",
      total_mca_boys: "10",
      total_mca_girls: "3",
      total_mca: "13",
      total_mtech_boys: "3",
      total_mtech_girls: "4",
      total_mtech: "7",
      total_msc_boys: "2",
      total_msc_girls: "1",
      total_msc: "3",
      overall_boys: "680",
      overall_girls: "195",
      overall_placed: "875",
      average_pakage: "6.95",
    },
    company: [
      {
        company_name: "Amazon",
        cse_boys: "8",
        cse_girls: "4",
        IT_boys: "5",
        IT_girls: "2",
        ece_boys: "3",
        ece_girls: "1",
        ee_boys: "0",
        ee_girls: "0",
        me_boys: "0",
        me_girls: "0",
        ce_boys: "0",
        ce_girls: "0",
        che_boys: "0",
        che_girls: "0",
        mba_boys: "0",
        mba_girls: "0",
        bba_boys: "0",
        bba_girls: "0",
        mca_boys: "2",
        mca_girls: "1",
        mtech_boys: "1",
        mtech_girls: "0",
        msc_boys: "0",
        msc_girls: "0",
        total_boys: "19",
        total_girls: "8",
        total_placed: "27",
        salary: "20.00",
      },
    ],
  },
};

const PlacementPage = () => {
  const [selectedBranch, setSelectedBranch] = useState("All");
  const [selectedSession, setSelectedSession] = useState("2022-23");
  const [sortOrder, setSortOrder] = useState("highest");

  const placementData = dummyData[selectedSession];
  const companyData = placementData?.company || [];

  // Available sessions for dropdown
  const sessions = Object.keys(dummyData).sort().reverse();

  // Enhanced filter logic
  const filteredCompanyData = companyData.filter((company) => {
    if (selectedBranch === "All") return true;

    const branchKey = selectedBranch.toLowerCase();
    const boysCount = parseInt(company[`${branchKey}_boys`]) || 0;
    const girlsCount = parseInt(company[`${branchKey}_girls`]) || 0;

    return boysCount > 0 || girlsCount > 0;
  });

  // Enhanced sort logic
  const sortedCompanyData = [...filteredCompanyData].sort((a, b) => {
    const salaryA = parseFloat(a.salary);
    const salaryB = parseFloat(b.salary);
    const multiplier = sortOrder === "highest" ? -1 : 1;

    return multiplier * (salaryA - salaryB);
  });

  const stats = [
    {
      label: "Total Placements",
      value: placementData.report.overall_placed,
      icon: "👥",
      color: "bg-blue-900/20",
      textColor: "text-blue-400",
      borderColor: "border-blue-800/30",
    },
    {
      label: "Average Package",
      value: `₹${placementData.report.average_pakage}L`,
      icon: "💰",
      color: "bg-green-900/20",
      textColor: "text-green-400",
      borderColor: "border-green-800/30",
    },
    {
      label: "Companies Visited",
      value: companyData.length,
      icon: "🏢",
      color: "bg-purple-900/20",
      textColor: "text-purple-400",
      borderColor: "border-purple-800/30",
    },
    {
      label: "Boys : Girls Ratio",
      value: `${placementData.report.overall_boys}:${placementData.report.overall_girls}`,
      icon: "⚖️",
      color: "bg-orange-900/20",
      textColor: "text-orange-400",
      borderColor: "border-orange-800/30",
    },
  ];

  const branches = [
    { value: "All", label: "All Branches" },
    { value: "CSE", label: "Computer Science" },
    { value: "IT", label: "Information Technology" },
    { value: "ECE", label: "Electronics" },
    { value: "EE", label: "Electrical" },
    { value: "ME", label: "Mechanical" },
    { value: "CE", label: "Civil" },
    { value: "CHE", label: "Chemical" },
    { value: "MBA", label: "MBA" },
    { value: "BBA", label: "BBA" },
    { value: "MCA", label: "MCA" },
    { value: "MTech", label: "M.Tech" },
    { value: "MSc", label: "M.Sc" },
  ];

  return (
    <main className="min-h-screen bg-gray-900" role="main">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header Section */}
        <header className="text-center mb-10">
          <h1 className="text-4xl font-bold text-white mb-2">
            MMMUT Placement Dashboard
          </h1>
          <p className="text-lg text-gray-400">
            Madan Mohan Malaviya University of Technology Placement Statistics{" "}
            {selectedSession}
          </p>
        </header>

        {/* Stats Cards */}
        <section
          aria-label="Placement Statistics"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
        >
          {stats.map((stat, index) => (
            <article
              key={index}
              className={`${stat.color} rounded-2xl p-6 transition-all duration-300 hover:shadow-xl hover:shadow-black/20 border ${stat.borderColor} backdrop-blur-sm`}
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-gray-300 font-medium">{stat.label}</h3>
                <span className="text-2xl" role="img" aria-label={stat.label}>
                  {stat.icon}
                </span>
              </div>
              <p className={`text-3xl font-bold ${stat.textColor}`}>
                {stat.value}
              </p>
            </article>
          ))}
        </section>

        {/* Filters Section */}
        <section
          aria-label="Data Filters"
          className="bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-xl shadow-black/20 p-6 mb-8 border border-gray-700"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Filter components */}
            <div className="space-y-2">
              <label
                htmlFor="session"
                className="text-sm font-medium text-gray-300"
              >
                Academic Session
              </label>
              <select
                id="session"
                value={selectedSession}
                onChange={(e) => setSelectedSession(e.target.value)}
                className="w-full rounded-lg bg-gray-700 border-gray-600 text-gray-300 focus:border-blue-500 focus:ring-blue-500"
                aria-label="Select academic session"
              >
                {sessions.map((session) => (
                  <option key={session} value={session}>
                    {session}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300">
                Branch Filter
              </label>
              <select
                value={selectedBranch}
                onChange={(e) => setSelectedBranch(e.target.value)}
                className="w-full rounded-lg bg-gray-700 border-gray-600 text-gray-300 focus:border-blue-500 focus:ring-blue-500"
              >
                {branches.map((branch) => (
                  <option key={branch.value} value={branch.value}>
                    {branch.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300">
                Package Sort
              </label>
              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
                className="w-full rounded-lg bg-gray-700 border-gray-600 text-gray-300 focus:border-blue-500 focus:ring-blue-500"
              >
                <option value="highest">Highest First</option>
                <option value="lowest">Lowest First</option>
              </select>
            </div>
          </div>
        </section>

        {/* Analytics Section */}
        <section
          aria-label="Placement Analytics"
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8"
        >
          <article className="bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-xl shadow-black/20 p-6 border border-gray-700">
            <h2 className="text-xl font-semibold text-white mb-6 flex items-center">
              <span className="mr-2" role="img" aria-label="Statistics">
                📊
              </span>
              Branch-wise Analysis
            </h2>
            <PlacementTable data={placementData} />
          </article>

          <article className="bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-xl shadow-black/20 p-6 border border-gray-700">
            <h2 className="text-xl font-semibold text-white mb-6 flex items-center">
              <span className="mr-2" role="img" aria-label="Graph">
                📈
              </span>
              Placement Distribution
            </h2>
            <PlacementBarChart data={placementData} />
          </article>
        </section>

        {/* Companies Section */}
        <section
          aria-label="Recruiting Companies"
          className="bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-xl shadow-black/20 p-6 border border-gray-700"
        >
          <h2 className="text-xl font-semibold text-white mb-6 flex items-center">
            <span className="mr-2" role="img" aria-label="Building">
              🏢
            </span>
            Recruiting Companies
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {sortedCompanyData.map((company, index) => (
              <CompanyCard
                key={index}
                company={company}
                aria-label={`${company.company_name} placement details`}
              />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
};

export default PlacementPage;
