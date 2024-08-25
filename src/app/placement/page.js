'use client';
import { useEffect, useState } from 'react';
import PlacementBarChart from '@/components/ui/chart';
import PlacementTable from '@/components/ui/table';
import CompanyCard from '@/components/ui/companyCard';
import { RingLoader } from 'react-spinners';


const PlacementPage = () => {
  const [placementData, setPlacementData] = useState({});
  const [companyData, setCompanyData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedBranch, setSelectedBranch] = useState('All');
  const [selectedSession, setSelectedSession] = useState('2021-22'); // State for selected session

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true); // Show loading state
      try {
        const response = await fetch(`https://mmmut-reso-placement-server.vercel.app/api/placement?session=${selectedSession}`);
        if (!response.ok) {
          throw new Error('Failed to fetch data');
        }
        const data = await response.json();

        if (data && data.report) {
          setPlacementData(data);
          setCompanyData(data.company);
        } else {
          setError('Unexpected data format');
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false); // Hide loading state
      }
    };

    fetchData();
  }, [selectedSession]); // Fetch data when selectedSession changes

  const handleBranchChange = (event) => {
    setSelectedBranch(event.target.value);
  };

  const handleSessionChange = (event) => {
    setSelectedSession(event.target.value); // Update selected session
  };

  const filteredCompanyData =
    selectedBranch === 'All'
      ? companyData
      : companyData.filter(
          (company) =>
            company[`${selectedBranch.toLowerCase()}_boys`] !== '0' ||
            company[`${selectedBranch.toLowerCase()}_girls`] !== '0'
        );

        if (loading) {
          return (
            <div className="flex justify-center items-center h-screen">
              <RingLoader />
            </div>
          );
        }
        

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div className="container mx-auto my-8">
      <h1 className="text-3xl font-bold mb-8 text-center">Placement Statistics</h1>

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
          <PlacementBarChart data={placementData.report} />
        </div>

        <div className="flex-1 border border-gray-300 rounded-lg shadow-lg p-4">
          <h2 className="text-xl font-semibold mb-4">Placement Data Table</h2>
          <PlacementTable data={placementData} />
        </div>
      </div>

      <div className="border border-gray-300 rounded-lg shadow-lg p-4">
        <h2 className="text-xl font-semibold mb-4">Companies and Placement Details</h2>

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
  );
};

export default PlacementPage;
