import { useState } from "react";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

const CompanyCard = ({ company }) => {
  const [expanded, setExpanded] = useState(false);

  const toggleExpand = () => {
    setExpanded(!expanded);
  };

  // Calculate total students for each branch
  const branchData = [
    { name: "CSE", boys: company.cse_boys, girls: company.cse_girls },
    { name: "IT", boys: company.IT_boys, girls: company.IT_girls },
    { name: "ECE", boys: company.ece_boys, girls: company.ece_girls },
    { name: "EE", boys: company.ee_boys, girls: company.ee_girls },
    { name: "ME", boys: company.me_boys, girls: company.me_girls },
    { name: "CE", boys: company.ce_boys, girls: company.ce_girls },
    { name: "CHE", boys: company.che_boys, girls: company.che_girls },
    { name: "MCA", boys: company.mca_boys, girls: company.mca_girls },
    { name: "MTech", boys: company.mtech_boys, girls: company.mtech_girls },
  ]
    .map((branch) => ({
      ...branch,
      total: parseInt(branch.boys) + parseInt(branch.girls),
    }))
    .filter((branch) => branch.total > 0);

  const pieData = {
    labels: branchData.map((b) => b.name),
    datasets: [
      {
        data: branchData.map((b) => b.total),
        backgroundColor: [
          "rgba(54, 162, 235, 0.8)",
          "rgba(75, 192, 192, 0.8)",
          "rgba(153, 102, 255, 0.8)",
          "rgba(255, 99, 132, 0.8)",
          "rgba(255, 159, 64, 0.8)",
          "rgba(255, 205, 86, 0.8)",
          "rgba(201, 203, 207, 0.8)",
          "rgba(100, 162, 235, 0.8)",
          "rgba(140, 192, 192, 0.8)",
        ],
        borderColor: [
          "rgb(54, 162, 235)",
          "rgb(75, 192, 192)",
          "rgb(153, 102, 255)",
          "rgb(255, 99, 132)",
          "rgb(255, 159, 64)",
          "rgb(255, 205, 86)",
          "rgb(201, 203, 207)",
          "rgb(100, 162, 235)",
          "rgb(140, 192, 192)",
        ],
        borderWidth: 1,
      },
    ],
  };

  const pieOptions = {
    plugins: {
      legend: {
        position: "right",
        labels: {
          color: "rgb(209, 213, 219)", // text-gray-300
          font: {
            size: 11,
          },
        },
      },
      tooltip: {
        backgroundColor: "rgba(17, 24, 39, 0.8)", // bg-gray-900 with opacity
        titleColor: "rgb(243, 244, 246)", // text-gray-100
        bodyColor: "rgb(209, 213, 219)", // text-gray-300
        borderColor: "rgb(75, 85, 99)", // gray-600
        borderWidth: 1,
        padding: 12,
        boxPadding: 4,
      },
    },
    maintainAspectRatio: false,
  };

  return (
    <div
      className={`bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl shadow-lg transition-all duration-300 
        ${expanded ? "w-full col-span-full" : ""} 
        hover:shadow-xl hover:shadow-black/20 cursor-pointer`}
      onClick={toggleExpand}
    >
      <div className="p-5">
        {/* Header */}
        <div className="flex justify-between items-start mb-4">
          <div>
            <h2 className="text-xl font-semibold text-white mb-1">
              {company.company_name}
            </h2>
            <p className="text-gray-400 text-sm">
              Batch {new Date().getFullYear()}
            </p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-green-400">
              ₹{company.salary}L
            </p>
            <p className="text-gray-400 text-sm">per annum</p>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="bg-gray-700/30 rounded-lg p-3">
            <p className="text-gray-400 text-sm">Total Placed</p>
            <p className="text-xl font-semibold text-blue-400">
              {company.total_placed}
            </p>
          </div>
          <div className="bg-gray-700/30 rounded-lg p-3">
            <p className="text-gray-400 text-sm">Gender Ratio</p>
            <p className="text-xl font-semibold text-purple-400">
              {company.total_boys}:{company.total_girls}
            </p>
          </div>
        </div>

        {/* Expanded Content */}
        {expanded && (
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Branch-wise Details */}
            <div className="bg-gray-700/30 rounded-lg p-4">
              <h3 className="text-lg font-semibold text-white mb-4">
                Branch-wise Distribution
              </h3>
              <div className="space-y-3">
                {branchData.map((branch, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-center"
                  >
                    <span className="text-gray-300">{branch.name}</span>
                    <div className="flex gap-4">
                      <span className="text-blue-400">B: {branch.boys}</span>
                      <span className="text-pink-400">G: {branch.girls}</span>
                      <span className="text-green-400 font-medium">
                        T: {branch.total}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Chart */}
            <div className="bg-gray-700/30 rounded-lg p-4">
              <h3 className="text-lg font-semibold text-white mb-4">
                Distribution Chart
              </h3>
              <div className="h-[300px]">
                <Pie data={pieData} options={pieOptions} />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CompanyCard;
