"use client";
import { useState, useEffect } from "react";
import PlacementBarChart from "../../components/web/placement/chart";
import PlacementTable from "../../components/web/placement/table";
import CompanyCard from "../../components/web/placement/cardcomponent";
import { Download } from 'lucide-react';

const PlacementPage = () => {
  const [selectedBranch, setSelectedBranch] = useState("All");
  const [selectedSession, setSelectedSession] = useState("2022-23");
  const [sortOrder, setSortOrder] = useState("highest");
  const [placementData, setPlacementData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch data from API
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await fetch(`https://personal-reso-server.vercel.app/api/placement?session=${selectedSession}`);
        if (!response.ok) {
          throw new Error('Failed to fetch data');
        }
        const data = await response.json();
        setPlacementData(data);
        setError(null);
      } catch (err) {
        setError(err.message);
        console.error('Error fetching placement data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [selectedSession]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header Skeleton */}
          <header className="text-center mb-10">
            <div className="h-10 w-96 mx-auto bg-gray-800 rounded-lg animate-pulse mb-2"></div>
            <div className="h-6 w-80 mx-auto bg-gray-800 rounded-lg animate-pulse"></div>
          </header>

          {/* Stats Cards Skeleton */}
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {[...Array(4)].map((_, index) => (
              <div
                key={index}
                className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700 animate-pulse"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="h-4 w-24 bg-gray-700 rounded"></div>
                  <div className="h-8 w-8 bg-gray-700 rounded"></div>
                </div>
                <div className="h-8 w-20 bg-gray-700 rounded"></div>
              </div>
            ))}
          </section>

          {/* Filters Section Skeleton */}
          <section className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 mb-8 border border-gray-700">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[...Array(3)].map((_, index) => (
                <div key={index} className="space-y-2">
                  <div className="h-4 w-24 bg-gray-700 rounded animate-pulse"></div>
                  <div className="h-10 w-full bg-gray-700 rounded animate-pulse"></div>
                </div>
              ))}
            </div>
          </section>

          {/* Analytics Section Skeleton */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {[...Array(2)].map((_, index) => (
              <div
                key={index}
                className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700"
              >
                <div className="h-6 w-48 bg-gray-700 rounded animate-pulse mb-6"></div>
                <div className="h-64 bg-gray-700 rounded animate-pulse"></div>
              </div>
            ))}
          </section>

          {/* Companies Section Skeleton */}
          <section className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
            <div className="h-6 w-48 bg-gray-700 rounded animate-pulse mb-6"></div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {[...Array(8)].map((_, index) => (
                <div
                  key={index}
                  className="bg-gray-700/50 rounded-xl p-4 animate-pulse"
                >
                  <div className="h-6 w-3/4 bg-gray-600 rounded mb-4"></div>
                  <div className="space-y-2">
                    <div className="h-4 w-1/2 bg-gray-600 rounded"></div>
                    <div className="h-4 w-2/3 bg-gray-600 rounded"></div>
                    <div className="h-4 w-1/3 bg-gray-600 rounded"></div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-red-500">Error: {error}</div>
      </div>
    );
  }

  const companyData = placementData?.company || [];

  // Available sessions - hardcoded since API doesn't provide session list
  const sessions = ["2022-23", "2021-22"];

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
    <div className="min-h-screen bg-gray-900 relative" role="main">
      <a
        href="https://www.mmmut.ac.in/pdf/Resume%20Template%202022-23.docx"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed right-6 bottom-6 flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 z-50 group"
        aria-label="Download Resume Template"
      >
        <Download className="w-5 h-5 transition-transform group-hover:scale-110" />
        <span className="font-sans">Resume Template</span>
      </a>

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
    </div>
  );
};

export default PlacementPage;
