const PlacementTable = ({ data }) => {
  const report = data.report;

  if (!report) {
    return <div>No data available</div>;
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
    <table className="min-w-full border-collapse border border-gray-300 ">
      <thead>
        <tr className="bg-gray-100 text-black font-bold">
          <th className="border border-gray-300 px-4 py-2">Branch</th>
          <th className="border border-gray-300 px-4 py-2">Boys Placed</th>
          <th className="border border-gray-300 px-4 py-2">Girls Placed</th>
          <th className="border border-gray-300 px-4 py-2">Total Placed</th>
        </tr>
      </thead>
      <tbody>
        {tableData.map((item, index) => (
          <tr key={index}>
            <td className="border border-gray-300 px-4 py-2">{item.branch}</td>
            <td className="border border-gray-300 px-4 py-2">{item.boys}</td>
            <td className="border border-gray-300 px-4 py-2">{item.girls}</td>
            <td className="border border-gray-300 px-4 py-2">{item.total}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default PlacementTable;
