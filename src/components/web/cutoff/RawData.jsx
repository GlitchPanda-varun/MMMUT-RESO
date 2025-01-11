const RawData = ({ data }) => {
  return (
    <div className="p-3 sm:p-6 rounded-lg shadow-lg bg-gray-800 border border-gray-700">
      <h2 className="text-xl sm:text-2xl font-bold mb-4 text-gray-100">Raw Data</h2>
      <div className="bg-gray-700 rounded border border-gray-600 p-4">
        <pre className="whitespace-pre-wrap text-gray-300 text-sm overflow-x-auto">
          {JSON.stringify(data, null, 2)}
        </pre>
      </div>
    </div>
  );
};

export default RawData; 