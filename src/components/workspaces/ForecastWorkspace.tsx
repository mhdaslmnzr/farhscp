import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/24/outline';

const ForecastWorkspace: React.FC = () => {
  const [selectedRow, setSelectedRow] = useState<number | null>(null);

  // Mock data for sparkline charts
  const generateSparklineData = () => {
    return Array.from({ length: 12 }, (_, i) => ({
      month: `M${i + 1}`,
      value: Math.floor(Math.random() * 100) + 50
    }));
  };

  const forecastData = [
    {
      id: 1,
      item: 'Product A',
      location: 'Warehouse 1',
      abc: 'A',
      history: generateSparklineData(),
      baseline: 85,
      adjusted: 92,
      error: '8.2%',
      notes: 'Promotion uplift applied',
      lastChange: {
        user: 'John Smith',
        timestamp: '2024-12-20 10:30',
        value: '+8.2%',
        reason: 'Promotion uplift applied'
      },
      changeHistory: [
        { user: 'John Smith', timestamp: '2024-12-20 10:30', value: '+8.2%', reason: 'Promotion uplift applied' },
        { user: 'Jane Doe', timestamp: '2024-12-19 14:15', value: '+5.1%', reason: 'Seasonal adjustment' },
        { user: 'Mike Johnson', timestamp: '2024-12-18 09:45', value: '+2.3%', reason: 'Market trend' }
      ]
    },
    {
      id: 2,
      item: 'Product B',
      location: 'Warehouse 2',
      abc: 'B',
      history: generateSparklineData(),
      baseline: 120,
      adjusted: 118,
      error: '1.7%',
      notes: 'Seasonal adjustment',
      lastChange: {
        user: 'Sarah Wilson',
        timestamp: '2024-12-20 11:15',
        value: '-1.7%',
        reason: 'Seasonal adjustment'
      },
      changeHistory: [
        { user: 'Sarah Wilson', timestamp: '2024-12-20 11:15', value: '-1.7%', reason: 'Seasonal adjustment' },
        { user: 'Tom Brown', timestamp: '2024-12-19 16:20', value: '+3.2%', reason: 'Supplier change' },
        { user: 'Lisa Chen', timestamp: '2024-12-18 13:30', value: '-0.8%', reason: 'Demand review' }
      ]
    },
    {
      id: 3,
      item: 'Product C',
      location: 'Warehouse 1',
      abc: 'C',
      history: generateSparklineData(),
      baseline: 45,
      adjusted: 52,
      error: '15.6%',
      notes: 'New supplier lead time',
      lastChange: {
        user: 'Alex Rodriguez',
        timestamp: '2024-12-20 08:45',
        value: '+15.6%',
        reason: 'New supplier lead time'
      },
      changeHistory: [
        { user: 'Alex Rodriguez', timestamp: '2024-12-20 08:45', value: '+15.6%', reason: 'New supplier lead time' },
        { user: 'Emma Davis', timestamp: '2024-12-19 12:10', value: '+8.9%', reason: 'Inventory review' },
        { user: 'Chris Lee', timestamp: '2024-12-18 10:25', value: '+12.3%', reason: 'Market expansion' }
      ]
    }
  ];

  const filters = [
    { label: 'Category', options: ['All', 'Electronics', 'Clothing', 'Food'] },
    { label: 'Location', options: ['All', 'Warehouse 1', 'Warehouse 2'] },
    { label: 'ABC', options: ['All', 'A', 'B', 'C'] },
    { label: 'Exceptions', options: ['All', 'High MAPE', 'Bias', 'Big Delta'] }
  ];

  const SparklineChart: React.FC<{ data: any[] }> = ({ data }) => (
    <div className="w-24 h-12">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <Line 
            type="monotone" 
            dataKey="value" 
            stroke="#3B82F6" 
            strokeWidth={2} 
            dot={false}
          />
          <XAxis dataKey="month" hide />
          <YAxis hide />
          <Tooltip 
            content={({ payload }) => 
              payload && payload[0] ? (
                <div className="bg-gray-800 p-2 border border-gray-600 rounded shadow text-white">
                  {payload[0].value}
                </div>
              ) : null
            }
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Forecast Workspace</h1>
          <p className="text-gray-400">Adjust and approve demand forecasts</p>
        </div>
        <button className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 transition-colors">
          Approve Forecast
        </button>
      </div>

      {/* Filters */}
      <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
        <div className="flex flex-wrap gap-4">
          {filters.map((filter, index) => (
            <div key={index} className="flex items-center space-x-2">
              <label className="text-sm font-medium text-gray-300">{filter.label}:</label>
              <select className="border border-gray-600 rounded-md px-3 py-1 text-sm bg-gray-700 text-white">
                {filter.options.map((option, optIndex) => (
                  <option key={optIndex} value={option}>{option}</option>
                ))}
              </select>
            </div>
          ))}
        </div>
      </div>

      {/* Forecast Grid */}
      <div className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-700">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Item</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Location</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">ABC</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Last Change</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">History</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Baseline</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Adjusted</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Error</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Notes</th>
              </tr>
            </thead>
            <tbody className="bg-gray-800 divide-y divide-gray-700">
              {forecastData.map((row, index) => (
                <tr 
                  key={row.id} 
                  className={`hover:bg-gray-700 cursor-pointer ${
                    selectedRow === index ? 'bg-gray-700' : ''
                  }`}
                  onClick={() => setSelectedRow(selectedRow === index ? null : index)}
                >
                  <td className="px-4 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-white">{row.item}</div>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <div className="text-sm text-white">{row.location}</div>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      row.abc === 'A' ? 'bg-red-900 text-red-300' :
                      row.abc === 'B' ? 'bg-yellow-900 text-yellow-300' :
                      'bg-green-900 text-green-300'
                    }`}>
                      {row.abc}
                    </span>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <div 
                      className="relative group cursor-help"
                      title={`${row.lastChange.user} - ${row.lastChange.timestamp}`}
                    >
                      <div className="flex items-center space-x-2">
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          row.lastChange.value.startsWith('+') ? 'bg-green-900 text-green-300' : 'bg-red-900 text-red-300'
                        }`}>
                          {row.lastChange.value}
                        </span>
                        <span className="text-xs text-gray-400">by {row.lastChange.user.split(' ')[0]}</span>
                      </div>
                      
                      {/* Hover Tooltip */}
                      <div className="absolute bottom-full left-0 mb-2 hidden group-hover:block bg-gray-900 p-3 rounded-lg border border-gray-600 shadow-lg z-10 w-64">
                        <div className="text-sm font-medium text-white mb-2">Last 3 Changes</div>
                        <div className="space-y-2">
                          {row.changeHistory.slice(0, 3).map((change, idx) => (
                            <div key={idx} className="text-xs">
                              <div className="flex items-center justify-between">
                                <span className="text-gray-300">{change.user}</span>
                                <span className={`px-1 py-0.5 rounded text-xs ${
                                  change.value.startsWith('+') ? 'bg-green-900 text-green-300' : 'bg-red-900 text-red-300'
                                }`}>
                                  {change.value}
                                </span>
                              </div>
                              <div className="text-gray-400 text-xs">{change.reason}</div>
                              <div className="text-gray-500 text-xs">{change.timestamp}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <SparklineChart data={row.history} />
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <div className="text-sm text-white">{row.baseline}</div>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <input
                      type="number"
                      value={row.adjusted}
                      onChange={(e) => {
                        // Handle change
                      }}
                      className="w-20 border border-gray-600 rounded px-2 py-1 text-sm bg-gray-700 text-white"
                    />
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <span className={`text-sm ${
                      parseFloat(row.error) > 10 ? 'text-red-400' : 'text-green-400'
                    }`}>
                      {row.error}
                    </span>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <div className="text-sm text-white">{row.notes}</div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Bulk Actions */}
      <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
        <h3 className="text-lg font-medium text-white mb-4">Bulk Actions</h3>
        <div className="flex space-x-4">
          <button className="bg-gray-700 text-white px-4 py-2 rounded-md hover:bg-gray-600 transition-colors">
            Copy Last Period
          </button>
          <button className="bg-gray-700 text-white px-4 py-2 rounded-md hover:bg-gray-600 transition-colors">
            Distribute Changes
          </button>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors">
            Apply % Adjustment
          </button>
        </div>
      </div>
    </div>
  );
};

export default ForecastWorkspace;
