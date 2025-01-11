const ErrorDisplay = ({ error }) => {
  return (
    <div className="p-3 sm:p-6 rounded-lg shadow-lg bg-gray-800 border border-red-700">
      <h2 className="text-xl sm:text-2xl font-bold mb-4 text-red-400">Error</h2>
      <div className="bg-red-900/50 text-red-100 rounded border border-red-700 p-4">
        {error}
      </div>
    </div>
  );
};

export default ErrorDisplay; 