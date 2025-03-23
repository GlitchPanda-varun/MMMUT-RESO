'use client'
import { useState } from "react";
import CutoffChart from '@/components/web/cutoff/chart';
import SearchForm from '@/components/web/cutoff/SearchForm';
import ErrorDisplay from '@/components/web/cutoff/ErrorDisplay';
import { FaChartLine, FaFilter, FaUniversity, FaInfoCircle } from 'react-icons/fa';

const Cutoff = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [session, setSession] = useState("2024-2025");
  const [course, setCourse] = useState("");
  const [round, setRound] = useState("");
  const [category, setCategory] = useState("");
  const [branch, setBranch] = useState("");
  const [quota, setQuota] = useState("");
  const [error, setError] = useState(null);

  const fetchData = async () => {
    if (!session || !course || !round || !category || !branch || !quota) {
      setError("Please fill in all the required fields");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `https://personal-reso-server.vercel.app/api/v1/cutoff?session=${session}&course=${course}&Round=${round}&Category=${category}&branch=${branch}&quota=${quota}`
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const jsonData = await response.json();

      if (!jsonData || jsonData.length === 0) {
        throw new Error('No data available for the selected criteria');
      }

      setData(jsonData);
    } catch (error) {
      console.error("Error fetching data:", error);
      setError(error.message);
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#0A1015] to-[#111827] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-primary mx-auto mb-4"></div>
          <p className="text-gray-400">Loading cutoff data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A1015] to-[#111827]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="bg-primary/10 p-4 rounded-full">
              <FaUniversity className="text-primary text-4xl" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            MMMUT Cutoff Explorer
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
            Analyze historical cutoff trends and make informed decisions about your academic future at MMMUT
          </p>
        </div>

        {/* Info Card */}
        <div className="bg-blue-900/20 border border-blue-800/30 rounded-xl p-6 mb-8">
          <div className="flex items-center gap-3 mb-3">
            <FaInfoCircle className="text-blue-400 text-xl" />
            <h3 className="text-blue-400 font-semibold">Important Information</h3>
          </div>
          <p className="text-gray-300 text-sm leading-relaxed">
            This tool provides historical cutoff data for various branches and categories at MMMUT.
            Use the filters below to explore cutoff trends across different academic sessions and admission rounds.
          </p>
        </div>

        {/* Main Content */}
        <div className="space-y-8">
          {/* Search Section */}
          <div className="bg-[#111827] rounded-xl border border-gray-800 shadow-xl backdrop-blur-xl">
            <div className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <FaFilter className="text-primary" />
                </div>
                <h2 className="text-xl font-semibold text-white">Cutoff Filters</h2>
              </div>
              <SearchForm
                {...{
                  session, setSession,
                  course, setCourse,
                  round, setRound,
                  category, setCategory,
                  branch, setBranch,
                  quota, setQuota,
                  handleFetchData: fetchData
                }}
              />
            </div>
          </div>

          {/* Results Section */}
          {data && data.length > 0 && (
            <div className="bg-[#111827] rounded-xl border border-gray-800 shadow-xl p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <FaChartLine className="text-primary" />
                </div>
                <h2 className="text-xl font-semibold text-white">Cutoff Analysis</h2>
              </div>

              {/* Selected Filters Display */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
                <div className="bg-gray-800/50 rounded-lg p-4">
                  <span className="text-gray-400 text-sm block mb-1">Branch</span>
                  <span className="text-white font-medium">{branch}</span>
                </div>
                <div className="bg-gray-800/50 rounded-lg p-4">
                  <span className="text-gray-400 text-sm block mb-1">Round</span>
                  <span className="text-white font-medium">{round}</span>
                </div>
                <div className="bg-gray-800/50 rounded-lg p-4">
                  <span className="text-gray-400 text-sm block mb-1">Category</span>
                  <span className="text-white font-medium">{category}</span>
                </div>
                <div className="bg-gray-800/50 rounded-lg p-4">
                  <span className="text-gray-400 text-sm block mb-1">Quota</span>
                  <span className="text-white font-medium">{quota}</span>
                </div>
                <div className="bg-gray-800/50 rounded-lg p-4">
                  <span className="text-gray-400 text-sm block mb-1">Session</span>
                  <span className="text-white font-medium">{session}</span>
                </div>
              </div>

              {/* Chart */}
              <div className="mt-6">
                <CutoffChart data={data} />
              </div>
            </div>
          )}

          {/* Error Display */}
          {error && (
            <div className="bg-[#111827] rounded-xl border border-red-800/50 shadow-xl p-6">
              <ErrorDisplay error={error} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Cutoff;


