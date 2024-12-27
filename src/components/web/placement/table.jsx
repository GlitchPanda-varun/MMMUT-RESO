const PlacementTable = ({ data }) => {
  const report = data.report;

  if (!report) {
    return (
      <div className="text-gray-400 text-center py-8">No data available</div>
    );
  }

  const tableData = [
    {
      branch: "CSE",
      boys: report.total_cse_boys,
      girls: report.total_cse_girls,
      total: report.total_cse,
    },
    {
      branch: "ECE",
      boys: report.total_ece_boys,
      girls: report.total_ece_girls,
      total: report.total_ece,
    },
    {
      branch: "EE",
      boys: report.total_ee_boys,
      girls: report.total_ee_girls,
      total: report.total_ee,
    },
    {
      branch: "ME",
      boys: report.total_me_boys,
      girls: report.total_me_girls,
      total: report.total_me,
    },
    {
      branch: "CE",
      boys: report.total_ce_boys,
      girls: report.total_ce_girls,
      total: report.total_ce,
    },
    {
      branch: "CHE",
      boys: report.total_che_boys,
      girls: report.total_che_girls,
      total: report.total_che,
    },
    {
      branch: "BBA/MBA",
      boys: report.total_bba_mba_boys,
      girls: report.total_bba_mba_girls,
      total: report.total_bba_mba,
    },
    {
      branch: "MCA",
      boys: report.total_mca_boys,
      girls: report.total_mca_girls,
      total: report.total_mca,
    },
    {
      branch: "MTech",
      boys: report.total_mtech_boys,
      girls: report.total_mtech_girls,
      total: report.total_mtech,
    },
  ];

  return (
    <div className="overflow-x-auto relative shadow-md sm:rounded-lg">
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left text-gray-300">
          <thead className="text-xs uppercase bg-gray-700 text-gray-300">
            <tr>
              <th
                scope="col"
                className="py-3 px-4 font-semibold tracking-wider"
              >
                Branch
              </th>
              <th
                scope="col"
                className="py-3 px-4 font-semibold tracking-wider text-center"
              >
                Boys Placed
              </th>
              <th
                scope="col"
                className="py-3 px-4 font-semibold tracking-wider text-center"
              >
                Girls Placed
              </th>
              <th
                scope="col"
                className="py-3 px-4 font-semibold tracking-wider text-center"
              >
                Total Placed
              </th>
            </tr>
          </thead>
          <tbody>
            {tableData.map((item, index) => (
              <tr
                key={index}
                className={`border-b border-gray-600 ${
                  index % 2 === 0 ? "bg-gray-800" : "bg-gray-700"
                } hover:bg-gray-600 transition-colors duration-200`}
              >
                <th
                  scope="row"
                  className="py-3 px-4 font-medium whitespace-nowrap"
                >
                  {item.branch}
                </th>
                <td className="py-3 px-4 text-center">
                  <span className="bg-blue-900/30 text-blue-300 py-1 px-3 rounded-full">
                    {item.boys}
                  </span>
                </td>
                <td className="py-3 px-4 text-center">
                  <span className="bg-pink-900/30 text-pink-300 py-1 px-3 rounded-full">
                    {item.girls}
                  </span>
                </td>
                <td className="py-3 px-4 text-center">
                  <span className="bg-green-900/30 text-green-300 py-1 px-3 rounded-full">
                    {item.total}
                  </span>
                </td>
              </tr>
            ))}
            {/* Total Row */}
            <tr className="bg-gray-900 font-semibold border-t-2 border-gray-600">
              <th scope="row" className="py-3 px-4">
                Total
              </th>
              <td className="py-3 px-4 text-center">
                <span className="bg-blue-900/30 text-blue-300 py-1 px-3 rounded-full">
                  {report.overall_boys}
                </span>
              </td>
              <td className="py-3 px-4 text-center">
                <span className="bg-pink-900/30 text-pink-300 py-1 px-3 rounded-full">
                  {report.overall_girls}
                </span>
              </td>
              <td className="py-3 px-4 text-center">
                <span className="bg-green-900/30 text-green-300 py-1 px-3 rounded-full">
                  {report.overall_placed}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Mobile View - Cards */}
      <div className="md:hidden space-y-4 mt-4">
        {tableData.map((item, index) => (
          <div
            key={index}
            className="bg-gray-800 p-4 rounded-lg border border-gray-700"
          >
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-lg font-semibold">{item.branch}</h3>
              <span className="bg-green-900/30 text-green-300 py-1 px-3 rounded-full">
                Total: {item.total}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <span className="text-sm text-gray-400">Boys</span>
                <div className="bg-blue-900/30 text-blue-300 py-1 px-3 rounded-full mt-1">
                  {item.boys}
                </div>
              </div>
              <div className="text-center">
                <span className="text-sm text-gray-400">Girls</span>
                <div className="bg-pink-900/30 text-pink-300 py-1 px-3 rounded-full mt-1">
                  {item.girls}
                </div>
              </div>
            </div>
          </div>
        ))}
        {/* Mobile Total Card */}
        <div className="bg-gray-900 p-4 rounded-lg border border-gray-600">
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-lg font-semibold">Overall Total</h3>
            <span className="bg-green-900/30 text-green-300 py-1 px-3 rounded-full">
              Total: {report.overall_placed}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center">
              <span className="text-sm text-gray-400">Boys</span>
              <div className="bg-blue-900/30 text-blue-300 py-1 px-3 rounded-full mt-1">
                {report.overall_boys}
              </div>
            </div>
            <div className="text-center">
              <span className="text-sm text-gray-400">Girls</span>
              <div className="bg-pink-900/30 text-pink-300 py-1 px-3 rounded-full mt-1">
                {report.overall_girls}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlacementTable;
