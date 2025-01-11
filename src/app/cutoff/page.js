'use client'
import { useState } from "react";
import CutoffChart from '@/components/web/cutoff/chart';
import SearchForm from '@/components/web/cutoff/SearchForm';
import ErrorDisplay from '@/components/web/cutoff/ErrorDisplay';
import { FaChartLine, FaFilter, FaUniversity } from 'react-icons/fa';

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
    if (!session || !course || !round || !category || !branch || !quota) return;
    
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

  const handleFetchData = async () => {
    await fetchData();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0A1015] flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A1015]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="flex justify-center mb-4">
            <FaUniversity className="text-primary text-4xl" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">
            MMMUT Cutoff Explorer
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-sm md:text-base">
            Explore and analyze historical cutoff trends for Madan Mohan Malaviya University of Technology
          </p>
        </div>

        {/* Main Content */}
        <div className="space-y-8">
          {/* Search Section */}
          <div className="bg-[#111827] rounded-xl border border-gray-800 shadow-xl">
            <div className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <FaFilter className="text-primary" />
                <h2 className="text-xl font-semibold text-white">Filter Options</h2>
              </div>
              <SearchForm 
                {...{
                  session, setSession,
                  course, setCourse,
                  round, setRound,
                  category, setCategory,
                  branch, setBranch,
                  quota, setQuota,
                  handleFetchData
                }}
              />
            </div>
          </div>

          {/* Results Section */}
          {data && data.length > 0 && (
            <div className="bg-[#111827] rounded-xl border border-gray-800 shadow-xl p-6">
              {/* Selected Filters Display */}
              <div className="flex flex-wrap gap-4 mb-6">
                <div className="flex items-center gap-2">
                  <span className="text-gray-400">Branch:</span>
                  <span className="text-white font-medium">{branch}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-gray-400">Round:</span>
                  <span className="text-white font-medium">{round}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-gray-400">Category:</span>
                  <span className="text-white font-medium">{category}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-gray-400">Quota:</span>
                  <span className="text-white font-medium">{quota}</span>
                </div>
              </div>

              {/* Chart */}
              <div className="mt-6">
                <CutoffChart data={data} />
              </div>
            </div>
          )}

          {error && (
            <div className="bg-[#111827] rounded-xl border border-red-800 shadow-xl p-6">
              <ErrorDisplay error={error} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Cutoff;


