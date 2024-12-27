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
} from "chart.js";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement
);

const PlacementChart = ({ data }) => {
  const [chartType, setChartType] = useState("overall"); // Default to 'overall' chart

  const handleChartTypeChange = (event) => {
    setChartType(event.target.value);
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
          "#FF6384",
          "#36A2EB",
          "#FFCE56",
          "#4BC0C0",
          "#9966FF",
          "#FF9F40",
          "#FF6384",
          "#36A2EB",
          "#FFCE56",
        ],
        hoverBackgroundColor: [
          "#FF6384",
          "#36A2EB",
          "#FFCE56",
          "#4BC0C0",
          "#9966FF",
          "#FF9F40",
          "#FF6384",
          "#36A2EB",
          "#FFCE56",
        ],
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
        backgroundColor: "#36A2EB",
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
        backgroundColor: "#FF6384",
      },
    ],
  };

  // Prepare data for Company-wise Placement Bar Chart
  const companyData = {
    labels: data.company
      ? data.company.map((company) => company.company_name)
      : [],
    datasets: [
      {
        label: "Total Placed",
        data: data.company
          ? data.company.map((company) =>
              company.salary ? parseFloat(company.salary) : 0
            )
          : [],
        backgroundColor: "#4BC0C0",
      },
    ],
  };

  return (
    <div className="w-full p-4 border border-gray-300 rounded-lg shadow-lg">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Placement Data</h2>
        <select
          value={chartType}
          onChange={handleChartTypeChange}
          className="p-2 border border-gray-300 rounded-md text-black font-bold"
        >
          <option value="overall">Overall Data</option>
          <option value="detailed">Detailed Data</option>
          <option value="company">Company-Placement</option>
        </select>
      </div>
      {chartType === "overall" ? (
        <div className="w-full h-96 flex justify-center items-center">
          <Pie
            data={pieData}
            options={{
              responsive: true,
              maintainAspectRatio: false,
              plugins: {
                legend: {
                  position: "right",
                  align: "center",
                },
              },
            }}
          />
        </div>
      ) : chartType === "detailed" ? (
        <div className="w-full overflow-x-auto">
          {" "}
          {/* Enable horizontal scrolling */}
          <div className="h-64" style={{ minWidth: "800px" }}>
            {" "}
            {/* Set a minWidth for the chart */}
            <Bar
              data={barData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: {
                    position: "top",
                  },
                  title: {
                    display: true,
                    text: "Branch Wise Placement",
                  },
                },
                scales: {
                  y: {
                    beginAtZero: true,
                  },
                },
              }}
            />
          </div>
        </div>
      ) : (
        <div className="w-full overflow-x-auto">
          {" "}
          {/* Enable horizontal scrolling */}
          <div className="h-64" style={{ minWidth: "800px" }}>
            {" "}
            {/* Set a minWidth for the chart */}
            <Bar
              data={companyData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: {
                    position: "top",
                  },
                  title: {
                    display: true,
                    text: "Company-wise Placement",
                  },
                },
                scales: {
                  y: {
                    beginAtZero: true,
                  },
                },
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default PlacementChart;
