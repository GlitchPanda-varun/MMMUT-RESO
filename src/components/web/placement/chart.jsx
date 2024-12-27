"use client";
import { useState } from "react";
import { Pie, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
} from "chart.js";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title
);

const PlacementChart = ({ data }) => {
  const [chartType, setChartType] = useState("overall");

  const handleChartTypeChange = (event) => {
    setChartType(event.target.value);
  };

  // Common chart options
  const commonOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          color: "#9ca3af", // text-gray-400
          font: {
            size: 12,
          },
        },
      },
      tooltip: {
        backgroundColor: "rgba(17, 24, 39, 0.8)", // bg-gray-900 with opacity
        titleColor: "#fff",
        bodyColor: "#fff",
        padding: 12,
        borderColor: "rgba(75, 85, 99, 0.3)", // border-gray-600
        borderWidth: 1,
        displayColors: true,
        usePointStyle: true,
      },
    },
  };

  // Prepare data for Pie Chart (Overall Data)
  const pieData = {
    labels: ["CSE", "ECE", "EE", "ME", "CE", "CHE", "BBA/MBA", "MCA", "M.Tech"],
    datasets: [
      {
        data: [
          data.report.total_cse,
          data.report.total_ece,
          data.report.total_ee,
          data.report.total_me,
          data.report.total_ce,
          data.report.total_che,
          data.report.total_bba_mba,
          data.report.total_mca,
          data.report.total_mtech,
        ],
        backgroundColor: [
          "rgba(59, 130, 246, 0.8)", // blue-500
          "rgba(16, 185, 129, 0.8)", // green-500
          "rgba(245, 158, 11, 0.8)", // yellow-500
          "rgba(239, 68, 68, 0.8)", // red-500
          "rgba(139, 92, 246, 0.8)", // purple-500
          "rgba(236, 72, 153, 0.8)", // pink-500
          "rgba(14, 165, 233, 0.8)", // sky-500
          "rgba(168, 85, 247, 0.8)", // purple-500
          "rgba(234, 88, 12, 0.8)", // orange-500
        ],
        borderColor: "rgba(17, 24, 39, 0.1)", // border color
        borderWidth: 2,
      },
    ],
  };

  // Prepare data for Bar Chart (Detailed Data)
  const barData = {
    labels: ["CSE", "ECE", "EE", "ME", "CE", "CHE", "BBA/MBA", "MCA", "M.Tech"],
    datasets: [
      {
        label: "Boys Placed",
        data: [
          data.report.total_cse_boys,
          data.report.total_ece_boys,
          data.report.total_ee_boys,
          data.report.total_me_boys,
          data.report.total_ce_boys,
          data.report.total_che_boys,
          data.report.total_bba_mba_boys,
          data.report.total_mca_boys,
          data.report.total_mtech_boys,
        ],
        backgroundColor: "rgba(59, 130, 246, 0.8)", // blue-500
        borderColor: "rgba(59, 130, 246, 1)",
        borderWidth: 1,
      },
      {
        label: "Girls Placed",
        data: [
          data.report.total_cse_girls,
          data.report.total_ece_girls,
          data.report.total_ee_girls,
          data.report.total_me_girls,
          data.report.total_ce_girls,
          data.report.total_che_girls,
          data.report.total_bba_mba_girls,
          data.report.total_mca_girls,
          data.report.total_mtech_girls,
        ],
        backgroundColor: "rgba(236, 72, 153, 0.8)", // pink-500
        borderColor: "rgba(236, 72, 153, 1)",
        borderWidth: 1,
      },
    ],
  };

  // Prepare data for Company-wise Placement Bar Chart
  const companyData = {
    labels: data.company?.map((company) => company.company_name) || [],
    datasets: [
      {
        label: "Package (LPA)",
        data: data.company?.map((company) => parseFloat(company.salary)) || [],
        backgroundColor: "rgba(16, 185, 129, 0.8)", // green-500
        borderColor: "rgba(16, 185, 129, 1)",
        borderWidth: 1,
      },
    ],
  };

  // Chart specific options
  const pieOptions = {
    ...commonOptions,
    plugins: {
      ...commonOptions.plugins,
      legend: {
        ...commonOptions.plugins.legend,
        position: "right",
      },
      title: {
        display: true,
        text: "Branch-wise Distribution",
        color: "#fff",
        font: {
          size: 16,
          weight: "bold",
        },
        padding: 20,
      },
    },
  };

  const barOptions = {
    ...commonOptions,
    plugins: {
      ...commonOptions.plugins,
      legend: {
        ...commonOptions.plugins.legend,
        position: "top",
      },
      title: {
        display: true,
        text: "Gender-wise Branch Distribution",
        color: "#fff",
        font: {
          size: 16,
          weight: "bold",
        },
        padding: 20,
      },
    },
    scales: {
      x: {
        grid: {
          color: "rgba(75, 85, 99, 0.2)", // gray-600 with opacity
        },
        ticks: {
          color: "#9ca3af", // text-gray-400
        },
      },
      y: {
        beginAtZero: true,
        grid: {
          color: "rgba(75, 85, 99, 0.2)", // gray-600 with opacity
        },
        ticks: {
          color: "#9ca3af", // text-gray-400
        },
      },
    },
  };

  const companyOptions = {
    ...commonOptions,
    plugins: {
      ...commonOptions.plugins,
      legend: {
        ...commonOptions.plugins.legend,
        position: "top",
      },
      title: {
        display: true,
        text: "Company-wise Packages (LPA)",
        color: "#fff",
        font: {
          size: 16,
          weight: "bold",
        },
        padding: 20,
      },
    },
    scales: {
      x: {
        grid: {
          color: "rgba(75, 85, 99, 0.2)",
        },
        ticks: {
          color: "#9ca3af",
          maxRotation: 45,
          minRotation: 45,
        },
      },
      y: {
        beginAtZero: true,
        grid: {
          color: "rgba(75, 85, 99, 0.2)",
        },
        ticks: {
          color: "#9ca3af",
          callback: (value) => `₹${value}L`,
        },
      },
    },
  };

  return (
    <div className="w-full bg-gray-800/50 backdrop-blur-sm rounded-xl shadow-xl border border-gray-700 p-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <h2 className="text-xl font-semibold text-white">
          Placement Analytics
        </h2>
        <select
          value={chartType}
          onChange={handleChartTypeChange}
          className="px-4 py-2 bg-gray-700 text-gray-200 rounded-lg border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
        >
          <option value="overall">Overall Distribution</option>
          <option value="detailed">Gender Distribution</option>
          <option value="company">Company Packages</option>
        </select>
      </div>

      <div className="relative w-full">
        {chartType === "overall" ? (
          <div className="h-[400px] sm:h-[500px]">
            <Pie data={pieData} options={pieOptions} />
          </div>
        ) : (
          <div className="relative w-full overflow-x-auto">
            <div className="h-[400px] sm:h-[500px] min-w-[600px]">
              <Bar
                data={chartType === "detailed" ? barData : companyData}
                options={chartType === "detailed" ? barOptions : companyOptions}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PlacementChart;
