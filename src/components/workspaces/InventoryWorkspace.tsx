import React, { useState } from 'react';
import { InformationCircleIcon } from '@heroicons/react/24/outline';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, ReferenceLine, ReferenceArea } from 'recharts';

const InventoryWorkspace: React.FC = () => {
  const [selectedRow, setSelectedRow] = useState<number | null>(null);

  const inventoryData = [
    {
      id: 1,
      item: 'Product A',
      location: 'Warehouse 1',
      abc: 'A',
      onHand: 150,
      daysOfCover: 12,
      safetyStock: 100,
      rop: 80,
      nextOrder: 'Dec 25',
      exception: 'low-stock',
      forecastData: [
        { day: 1, stock: 150, incomingPO: null },
        { day: 2, stock: 145, incomingPO: null },
        { day: 3, stock: 140, incomingPO: null },
        { day: 4, stock: 135, incomingPO: null },
        { day: 5, stock: 130, incomingPO: null },
        { day: 6, stock: 125, incomingPO: null },
        { day: 7, stock: 120, incomingPO: null },
        { day: 8, stock: 115, incomingPO: null },
        { day: 9, stock: 110, incomingPO: null },
        { day: 10, stock: 105, incomingPO: null },
        { day: 11, stock: 100, incomingPO: null },
        { day: 12, stock: 95, incomingPO: null },
        { day: 13, stock: 90, incomingPO: null },
        { day: 14, stock: 85, incomingPO: null },
        { day: 15, stock: 80, incomingPO: null },
        { day: 16, stock: 75, incomingPO: null },
        { day: 17, stock: 70, incomingPO: null },
        { day: 18, stock: 65, incomingPO: null },
        { day: 19, stock: 60, incomingPO: null },
        { day: 20, stock: 55, incomingPO: null },
        { day: 21, stock: 50, incomingPO: null },
        { day: 22, stock: 45, incomingPO: null },
        { day: 23, stock: 40, incomingPO: null },
        { day: 24, stock: 35, incomingPO: null },
        { day: 25, stock: 30, incomingPO: null },
        { day: 26, stock: 25, incomingPO: null },
        { day: 27, stock: 20, incomingPO: null },
        { day: 28, stock: 15, incomingPO: null },
        { day: 29, stock: 10, incomingPO: null },
        { day: 30, stock: 5, incomingPO: null }
      ],
      incomingPOs: [
        { day: 25, quantity: 200, supplier: 'ABC Supplies' }
      ]
    },
    {
      id: 2,
      item: 'Product B',
      location: 'Warehouse 2',
      abc: 'B',
      onHand: 300,
      daysOfCover: 25,
      safetyStock: 120,
      rop: 150,
      nextOrder: 'Jan 5',
      exception: 'none',
      forecastData: [
        { day: 1, stock: 300, incomingPO: null },
        { day: 2, stock: 295, incomingPO: null },
        { day: 3, stock: 290, incomingPO: null },
        { day: 4, stock: 285, incomingPO: null },
        { day: 5, stock: 280, incomingPO: null },
        { day: 6, stock: 275, incomingPO: null },
        { day: 7, stock: 270, incomingPO: null },
        { day: 8, stock: 265, incomingPO: null },
        { day: 9, stock: 260, incomingPO: null },
        { day: 10, stock: 255, incomingPO: null },
        { day: 11, stock: 250, incomingPO: null },
        { day: 12, stock: 245, incomingPO: null },
        { day: 13, stock: 240, incomingPO: null },
        { day: 14, stock: 235, incomingPO: null },
        { day: 15, stock: 230, incomingPO: null },
        { day: 16, stock: 225, incomingPO: null },
        { day: 17, stock: 220, incomingPO: null },
        { day: 18, stock: 215, incomingPO: null },
        { day: 19, stock: 210, incomingPO: null },
        { day: 20, stock: 205, incomingPO: null },
        { day: 21, stock: 200, incomingPO: null },
        { day: 22, stock: 195, incomingPO: null },
        { day: 23, stock: 190, incomingPO: null },
        { day: 24, stock: 185, incomingPO: null },
        { day: 25, stock: 180, incomingPO: null },
        { day: 26, stock: 175, incomingPO: null },
        { day: 27, stock: 170, incomingPO: null },
        { day: 28, stock: 165, incomingPO: null },
        { day: 29, stock: 160, incomingPO: null },
        { day: 30, stock: 155, incomingPO: null }
      ],
      incomingPOs: []
    },
    {
      id: 3,
      item: 'Product C',
      location: 'Warehouse 1',
      abc: 'C',
      onHand: 800,
      daysOfCover: 45,
      safetyStock: 200,
      rop: 300,
      nextOrder: 'Jan 15',
      exception: 'overstock',
      forecastData: [
        { day: 1, stock: 800, incomingPO: null },
        { day: 2, stock: 795, incomingPO: null },
        { day: 3, stock: 790, incomingPO: null },
        { day: 4, stock: 785, incomingPO: null },
        { day: 5, stock: 780, incomingPO: null },
        { day: 6, stock: 775, incomingPO: null },
        { day: 7, stock: 770, incomingPO: null },
        { day: 8, stock: 765, incomingPO: null },
        { day: 9, stock: 760, incomingPO: null },
        { day: 10, stock: 755, incomingPO: null },
        { day: 11, stock: 750, incomingPO: null },
        { day: 12, stock: 745, incomingPO: null },
        { day: 13, stock: 740, incomingPO: null },
        { day: 14, stock: 735, incomingPO: null },
        { day: 15, stock: 730, incomingPO: null },
        { day: 16, stock: 725, incomingPO: null },
        { day: 17, stock: 720, incomingPO: null },
        { day: 18, stock: 715, incomingPO: null },
        { day: 19, stock: 710, incomingPO: null },
        { day: 20, stock: 705, incomingPO: null },
        { day: 21, stock: 700, incomingPO: null },
        { day: 22, stock: 695, incomingPO: null },
        { day: 23, stock: 690, incomingPO: null },
        { day: 24, stock: 685, incomingPO: null },
        { day: 25, stock: 680, incomingPO: null },
        { day: 26, stock: 675, incomingPO: null },
        { day: 27, stock: 670, incomingPO: null },
        { day: 28, stock: 665, incomingPO: null },
        { day: 29, stock: 660, incomingPO: null },
        { day: 30, stock: 655, incomingPO: null }
      ],
      incomingPOs: []
    }
  ];

  const SafetyStockSlider: React.FC<{ value: number; onChange: (value: number) => void }> = ({ value, onChange }) => (
    <div className="flex items-center space-x-2">
      <input
        type="range"
        min="90"
        max="98"
        value={value}
        onChange={(e) => onChange(parseInt(e.target.value))}
        className="w-20"
      />
      <span className="text-sm font-medium text-gray-900">{value}%</span>
    </div>
  );

  const InfoBadge: React.FC<{ text: string }> = ({ text }) => (
    <div className="group relative">
      <InformationCircleIcon className="w-4 h-4 text-blue-500 cursor-help" />
      <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-gray-900 text-white text-xs rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
        {text}
        <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
      </div>
    </div>
  );

  const InventoryForecastChart: React.FC<{ data: Array<{day: number, stock: number, incomingPO: number | null}>; safetyStock: number; incomingPOs: Array<{day: number, quantity: number, supplier: string}> }> = ({ data, safetyStock, incomingPOs }) => (
    <div className="w-32 h-20">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <Line 
            type="monotone" 
            dataKey="stock" 
            stroke="#3B82F6" 
            strokeWidth={2} 
            dot={false}
          />
          
          {/* Safety Stock Band */}
          <ReferenceArea 
            y1={0} 
            y2={safetyStock} 
            fill="#EF4444" 
            fillOpacity={0.1} 
          />
          
          {/* Safety Stock Line */}
          <ReferenceLine 
            y={safetyStock} 
            stroke="#EF4444" 
            strokeDasharray="3 3" 
            strokeWidth={1}
          />
          
          {/* Today's Marker */}
          <ReferenceLine 
            x={1} 
            stroke="#10B981" 
            strokeWidth={2}
          />
          
          {/* Incoming PO Indicators */}
          {incomingPOs.map((po, index) => (
            <ReferenceLine 
              key={index}
              x={po.day} 
              stroke="#F59E0B" 
              strokeWidth={3}
              strokeDasharray="0"
            />
          ))}
          
          <XAxis dataKey="day" hide />
          <YAxis hide />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Inventory Workspace</h1>
          <p className="text-gray-400">Manage inventory policies and monitor stock levels</p>
        </div>
        <div className="flex space-x-3">
          <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors">
            Create PO
          </button>
          <button className="bg-gray-700 text-white px-4 py-2 rounded-md hover:bg-gray-600 transition-colors">
            Show A Items First
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
        <div className="flex flex-wrap gap-4">
          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium text-gray-300">Exceptions:</label>
            <select className="border border-gray-600 rounded-md px-3 py-1 text-sm bg-gray-700 text-white">
              <option>All</option>
              <option>Low Stock</option>
              <option>Overstock</option>
              <option>Policy Violation</option>
            </select>
          </div>
          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium text-gray-300">ABC:</label>
            <select className="border border-gray-600 rounded-md px-3 py-1 text-sm bg-gray-700 text-white">
              <option>All</option>
              <option>A</option>
              <option>B</option>
              <option>C</option>
            </select>
          </div>
          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium text-gray-300">Location:</label>
            <select className="border border-gray-600 rounded-md px-3 py-1 text-sm bg-gray-700 text-white">
              <option>All</option>
              <option>Warehouse 1</option>
              <option>Warehouse 2</option>
            </select>
          </div>
        </div>
      </div>

      {/* Inventory Grid */}
      <div className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-700">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Item</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Location</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ABC</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Forecast</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">On-Hand</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Days of Cover</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Safety Stock
                  <InfoBadge text="Higher service level increases safety stock and cash tied in stock" />
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  ROP
                  <InfoBadge text="Reorder point triggers new purchase orders when stock falls below this level" />
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Next Order</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Exception</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-gray-800 divide-y divide-gray-700">
              {inventoryData.map((row, index) => (
                <tr 
                  key={row.id} 
                  className={`hover:bg-gray-700 cursor-pointer ${
                    selectedRow === index ? 'bg-gray-700' : ''
                  } ${
                    row.exception === 'low-stock' ? 'border-l-4 border-l-red-500' :
                    row.exception === 'overstock' ? 'border-l-4 border-l-yellow-500' : ''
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
                      row.abc === 'A' ? 'bg-red-100 text-red-800' :
                      row.abc === 'B' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {row.abc}
                    </span>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <InventoryForecastChart 
                      data={row.forecastData} 
                      safetyStock={row.safetyStock} 
                      incomingPOs={row.incomingPOs}
                    />
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <div className="text-sm text-white">{row.onHand}</div>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-2">
                      <div className="w-20 bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${
                            row.daysOfCover < 15 ? 'bg-red-500' :
                            row.daysOfCover < 25 ? 'bg-yellow-500' : 'bg-green-500'
                          }`}
                          style={{ width: `${Math.min((row.daysOfCover / 30) * 100, 100)}%` }}
                        ></div>
                      </div>
                      <span className="text-sm text-white">{row.daysOfCover}</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-white">{row.safetyStock}</span>
                      <SafetyStockSlider 
                        value={95} 
                        onChange={(value) => console.log('Service level changed to:', value)} 
                      />
                    </div>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <div className="text-sm text-white">{row.rop}</div>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <div className="text-sm text-white">{row.nextOrder}</div>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    {row.exception === 'none' ? (
                      <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                        None
                      </span>
                    ) : row.exception === 'low-stock' ? (
                      <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-800">
                        Low Stock
                      </span>
                    ) : (
                      <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-yellow-100 text-yellow-800">
                        Overstock
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <div className="flex space-x-2">
                      <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                        Create PO
                      </button>
                      <button className="text-gray-600 hover:text-gray-800 text-sm font-medium">
                        Snooze
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Policy Management */}
      <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
        <h3 className="text-lg font-medium text-white mb-4">Policy Management</h3>
        <div className="grid grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium text-white mb-3">Service Level Settings</h4>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-white">A Items:</span>
                <SafetyStockSlider value={98} onChange={() => {}} />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-white">B Items:</span>
                <SafetyStockSlider value={95} onChange={() => {}} />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-white">C Items:</span>
                <SafetyStockSlider value={90} onChange={() => {}} />
              </div>
            </div>
          </div>
          <div>
            <h4 className="font-medium text-white mb-3">Lead Time Settings</h4>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-white">Default Lead Time:</span>
                <input 
                  type="number" 
                  defaultValue={14} 
                  className="w-20 border border-gray-600 rounded px-2 py-1 text-sm bg-gray-700 text-white"
                />
                <span className="text-sm text-white">days</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-white">Safety Buffer:</span>
                <input 
                  type="number" 
                  defaultValue={3} 
                  className="w-20 border border-gray-600 rounded px-2 py-1 text-sm bg-gray-700 text-white"
                />
                <span className="text-sm text-white">days</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InventoryWorkspace;
