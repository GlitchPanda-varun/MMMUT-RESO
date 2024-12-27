import { useState } from "react";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

const CompanyCard = ({ company }) => {
  const [expanded, setExpanded] = useState(false);

  const toggleExpand = () => {
    setExpanded(!expanded);
  };

  // Ensure that the values are added as numbers
  const pieData = {
    labels: ["CSE", "ECE", "EE", "ME", "CE", "CHE", "MCA", "MTech", "BBA/MBA"],
    datasets: [
      {
        data: [
          Number(company.cse_boys) + Number(company.cse_girls),
          Number(company.ece_boys) + Number(company.ece_girls),
          Number(company.ee_boys) + Number(company.ee_girls),
          Number(company.me_boys) + Number(company.me_girls),
          Number(company.ce_boys) + Number(company.ce_girls),
          Number(company.che_boys) + Number(company.che_girls),
          Number(company.mca_boys) + Number(company.mca_girls),
          Number(company.mtech_boys) + Number(company.mtech_girls),
          Number(company.bba_mba_boys) + Number(company.bba_mba_girls),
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
      },
    ],
  };

  const pieOptions = {
    plugins: {
      legend: {
        position: "right", // Set legend position to the right
      },
    },
  };

  return (
    <div
      className={`bg-white border border-gray-300 shadow-md rounded-lg p-4 m-2 ${
        expanded ? "w-full lg:w-3/4" : "w-64"
      } transition-all duration-300 ease-in-out flex-none`}
      onClick={toggleExpand}
      style={{ cursor: "pointer" }}
    >
      <h2 className="text-lg font-semibold mb-2">{company.company_name}</h2>
      <p className="mb-1">Students Placed: {company.total_placed}</p>
      <p className="mb-1">Package: {company.salary} LPA</p>
      {expanded && (
        <div className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div>
            <p className="font-bold mb-2">Branch-wise Placement:</p>
            <ul className="list-disc pl-4">
              <li>
                CSE: {company.cse_boys} Boys, {company.cse_girls} Girls
              </li>
              <li>
                ECE: {company.ece_boys} Boys, {company.ece_girls} Girls
              </li>
              <li>
                EE: {company.ee_boys} Boys, {company.ee_girls} Girls
              </li>
              <li>
                ME: {company.me_boys} Boys, {company.me_girls} Girls
              </li>
              <li>
                CE: {company.ce_boys} Boys, {company.ce_girls} Girls
              </li>
              <li>
                CHE: {company.che_boys} Boys, {company.che_girls} Girls
              </li>
              <li>
                MCA: {company.mca_boys} Boys, {company.mca_girls} Girls
              </li>
              <li>
                MTech: {company.mtech_boys} Boys, {company.mtech_girls} Girls
              </li>
              <li>
                BBA/MBA: {company.bba_mba_boys} Boys, {company.bba_mba_girls}{" "}
                Girls
              </li>
            </ul>
          </div>
          <div
            className="border border-gray-300 rounded-lg p-2 flex justify-center items-center"
            style={{ height: "300px" }}
          >
            <Pie data={pieData} options={pieOptions} width={100} height={100} />
          </div>
        </div>
      )}
    </div>
  );
};

export default CompanyCard;
