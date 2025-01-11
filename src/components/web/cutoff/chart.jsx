import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

const CutoffChart = ({ data }) => {
  // Transform the data for the chart
  const chartData = data?.map(item => {
    const cutoffData = item.cutoff[0];
    return {
      branch: cutoffData.branch,
      openingRank: parseInt(cutoffData.or),
      closingRank: parseInt(cutoffData.cr),
      category: cutoffData.Category,
      round: cutoffData.Round
    };
  }) || [];

  // Calculate statistics
  const stats = {
    averageOR: Math.round(
      chartData.reduce((acc, curr) => acc + curr.openingRank, 0) / chartData.length
    ),
    averageCR: Math.round(
      chartData.reduce((acc, curr) => acc + curr.closingRank, 0) / chartData.length
    ),
    highestOR: Math.max(...chartData.map(item => item.openingRank)),
    lowestCR: Math.min(...chartData.map(item => item.closingRank))
  };

  const darkTheme = {
    backgroundColor: '#1F2937', // Dark background
    textColor: '#F3F4F6',      // Light text
    gridColor: '#374151',      // Darker grid lines
    tooltipStyle: {
      backgroundColor: '#374151',
      border: 'none',
      borderRadius: '0.375rem',
      color: '#F3F4F6'
    }
  };

  return (
    <div className="w-full text-gray-100 space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-gray-700/50 border border-gray-600 p-3 sm:p-4 rounded-lg">
          <h3 className="text-xs sm:text-sm font-semibold text-gray-400">Average Opening Rank</h3>
          <p className="text-xl sm:text-2xl font-bold text-blue-400">{stats.averageOR}</p>
        </div>
        <div className="bg-gray-700/50 border border-gray-600 p-3 sm:p-4 rounded-lg">
          <h3 className="text-xs sm:text-sm font-semibold text-gray-400">Average Closing Rank</h3>
          <p className="text-xl sm:text-2xl font-bold text-green-400">{stats.averageCR}</p>
        </div>
        <div className="bg-gray-700/50 border border-gray-600 p-3 sm:p-4 rounded-lg">
          <h3 className="text-xs sm:text-sm font-semibold text-gray-400">Highest Opening Rank</h3>
          <p className="text-xl sm:text-2xl font-bold text-purple-400">{stats.highestOR}</p>
        </div>
        <div className="bg-gray-700/50 border border-gray-600 p-3 sm:p-4 rounded-lg">
          <h3 className="text-xs sm:text-sm font-semibold text-gray-400">Lowest Closing Rank</h3>
          <p className="text-xl sm:text-2xl font-bold text-yellow-400">{stats.lowestCR}</p>
        </div>
      </div>

      {/* Chart */}
      <div className="bg-gray-700/50 border border-gray-600 p-3 sm:p-4 rounded-lg">
        <h3 className="text-lg sm:text-xl font-bold mb-4 text-gray-100">Rank Distribution</h3>
        <ResponsiveContainer width="100%" height={300} className="mt-4">
          <BarChart
            data={chartData}
            margin={{
              top: 20,
              right: 10,
              left: -10,
              bottom: 5,
            }}
          >
            <CartesianGrid 
              strokeDasharray="3 3" 
              stroke={darkTheme.gridColor}
            />
            <XAxis 
              dataKey="branch" 
              stroke={darkTheme.textColor}
              tick={{ fill: darkTheme.textColor, fontSize: '12px' }}
              angle={0}
              textAnchor="middle"
              height={40}
              interval={0}
              label={{ value: 'Branch', position: 'insideBottom', offset: -5, fill: darkTheme.textColor }}
            />
            <YAxis 
              stroke={darkTheme.textColor}
              tick={{ fill: darkTheme.textColor, fontSize: '12px' }}
            />
            <Tooltip 
              contentStyle={{
                ...darkTheme.tooltipStyle,
                fontSize: '12px'
              }}
              cursor={{ fill: 'rgba(55, 65, 81, 0.5)' }}
            />
            <Legend 
              wrapperStyle={{ 
                color: darkTheme.textColor,
                fontSize: '12px',
                paddingTop: '15px'
              }}
            />
            <Bar 
              dataKey="openingRank" 
              fill="#3B82F6" 
              name="Opening Rank"
              radius={[4, 4, 0, 0]}
            />
            <Bar 
              dataKey="closingRank" 
              fill="#10B981" 
              name="Closing Rank"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
        
        {/* Mobile tip */}
        <div className="mt-2 text-xs text-gray-400 text-center sm:hidden">
          Tip: Rotate your device for a better view of the chart
        </div>
      </div>
    </div>
  );
};

export default CutoffChart;
