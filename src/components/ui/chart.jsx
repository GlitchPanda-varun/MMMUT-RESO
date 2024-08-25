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
          data.total_cse,
          data.total_ece,
          data.total_ee,
          data.total_me,
          data.total_ce,
          data.total_che,
          data.total_bba_mba,
          data.total_mca,
          data.total_mtech,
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
          data.total_cse_boys,
          data.total_ece_boys,
          data.total_ee_boys,
          data.total_me_boys,
          data.total_ce_boys,
          data.total_che_boys,
          data.total_bba_mba_boys,
          data.total_mca_boys,
          data.total_mtech_boys,
        ],
        backgroundColor: "#36A2EB",
      },
      {
        label: "Girls Placed",
        data: [
          data.total_cse_girls,
          data.total_ece_girls,
          data.total_ee_girls,
          data.total_me_girls,
          data.total_ce_girls,
          data.total_che_girls,
          data.total_bba_mba_girls,
          data.total_mca_girls,
          data.total_mtech_girls,
        ],
        backgroundColor: "#FF6384",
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
          className="p-2 border border-gray-300 rounded-md"
        >
          <option value="overall">Show Overall Data</option>
          <option value="detailed">Show Detailed Data</option>
        </select>
      </div>
      {chartType === "overall" ? (
        <div className="w-full h-64">
          <Pie data={pieData} />
        </div>
      ) : (
        <div className="w-full h-64">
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
      )}
    </div>
  );
};

// SSR started
export const getServerSideProps = async () => {
  try {
    const selectedSession = "2021-22";
    const { data } = await axios.get(
      `https://mmmut-reso-placement-server.vercel.app/api/placement?session=${selectedSession}`
    );

    return {
      props: { data },
    };
  } catch (error) {
    console.error("Error fetching placement data:", error);
    return {
      props: { data: null },
    };
  }
};

export default PlacementChart;
