import React, { useState } from 'react';
import { 
  PlusIcon, 
  ExclamationTriangleIcon, 
  ClockIcon,
  TruckIcon,
  CheckCircleIcon,
  XCircleIcon
} from '@heroicons/react/24/outline';

const OrdersWorkspace: React.FC = () => {
  const [selectedRow, setSelectedRow] = useState<number | null>(null);
  const [showPOCreation, setShowPOCreation] = useState(false);

  const ordersData = [
    {
      id: 'PO-001',
      supplier: 'Tech Supplies Inc.',
      itemsCount: 3,
      totalQuantity: 150,
      status: 'placed',
      eta: 'Dec 28',
      risk: 'low',
      reliability: 'high',
      totalValue: '$2,450'
    },
    {
      id: 'PO-002',
      supplier: 'Global Electronics',
      itemsCount: 2,
      totalQuantity: 75,
      status: 'draft',
      eta: 'Jan 5',
      risk: 'medium',
      reliability: 'medium',
      totalValue: '$1,200'
    },
    {
      id: 'PO-003',
      supplier: 'Fast Parts Co.',
      itemsCount: 1,
      totalQuantity: 200,
      status: 'in-transit',
      eta: 'Dec 30',
      risk: 'high',
      reliability: 'low',
      totalValue: '$800'
    },
    {
      id: 'PO-004',
      supplier: 'Quality Components',
      itemsCount: 4,
      totalQuantity: 300,
      status: 'delayed',
      eta: 'Jan 8',
      risk: 'high',
      reliability: 'medium',
      totalValue: '$3,600'
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'draft':
        return <ClockIcon className="w-4 h-4 text-gray-400" />;
      case 'placed':
        return <CheckCircleIcon className="w-4 h-4 text-green-400" />;
      case 'in-transit':
        return <TruckIcon className="w-4 h-4 text-blue-400" />;
      case 'delayed':
        return <ExclamationTriangleIcon className="w-4 h-4 text-red-400" />;
      default:
        return <ClockIcon className="w-4 h-4 text-gray-400" />;
    }
  };

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      draft: { bg: 'bg-gray-700', text: 'text-gray-300', label: 'Draft' },
      placed: { bg: 'bg-green-900', text: 'text-green-300', label: 'Placed' },
      'in-transit': { bg: 'bg-blue-900', text: 'text-blue-300', label: 'In Transit' },
      delayed: { bg: 'bg-red-900', text: 'text-red-300', label: 'Delayed' }
    };

    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.draft;
    
    return (
      <span className={`inline-flex items-center px-2 py-1 text-xs font-semibold rounded-full ${config.bg} ${config.text}`}>
        {getStatusIcon(status)}
        <span className="ml-1">{config.label}</span>
      </span>
    );
  };

  const getRiskBadge = (risk: string) => {
    const riskConfig = {
      low: { bg: 'bg-green-900', text: 'text-green-300', label: 'Low Risk' },
      medium: { bg: 'bg-yellow-900', text: 'text-yellow-300', label: 'Medium Risk' },
      high: { bg: 'bg-red-900', text: 'text-red-300', label: 'High Risk' }
    };

    const config = riskConfig[risk as keyof typeof riskConfig] || riskConfig.medium;
    
    return (
      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${config.bg} ${config.text}`}>
        {config.label}
      </span>
    );
  };

  const getReliabilityBadge = (reliability: string) => {
    const reliabilityConfig = {
      high: { bg: 'bg-green-900', text: 'text-green-300', icon: '↑', label: 'High' },
      medium: { bg: 'bg-yellow-900', text: 'text-yellow-300', icon: '→', label: 'Medium' },
      low: { bg: 'bg-red-900', text: 'text-red-300', icon: '↓', label: 'Low' }
    };

    const config = reliabilityConfig[reliability as keyof typeof reliabilityConfig] || reliabilityConfig.medium;
    
    return (
      <span className={`inline-flex items-center px-2 py-1 text-xs font-semibold rounded-full ${config.bg} ${config.text}`}>
        <span className="mr-1">{config.icon}</span>
        {config.label}
      </span>
    );
  };

  const POCreationModal: React.FC = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-gray-800 p-6 rounded-lg border border-gray-700 w-96 max-h-[80vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-medium text-white">Create Purchase Order</h3>
          <button 
            onClick={() => setShowPOCreation(false)}
            className="text-gray-400 hover:text-white"
          >
            <XCircleIcon className="w-6 h-6" />
          </button>
        </div>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Supplier</label>
            <select className="w-full border border-gray-600 rounded-md px-3 py-2 bg-gray-700 text-white">
              <option>Tech Supplies Inc.</option>
              <option>Global Electronics</option>
              <option>Fast Parts Co.</option>
              <option>Quality Components</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Items</label>
            <div className="space-y-2">
              <div className="flex items-center justify-between p-2 bg-gray-700 rounded">
                <span className="text-sm text-white">Product A</span>
                <input 
                  type="number" 
                  defaultValue={50}
                  className="w-20 border border-gray-600 rounded px-2 py-1 text-sm bg-gray-600 text-white"
                />
              </div>
              <div className="flex items-center justify-between p-2 bg-gray-700 rounded">
                <span className="text-sm text-white">Product B</span>
                <input 
                  type="number" 
                  defaultValue={25}
                  className="w-20 border border-gray-600 rounded px-2 py-1 text-sm bg-gray-600 text-white"
                />
              </div>
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Expected Delivery</label>
            <input 
              type="date" 
              className="w-full border border-gray-600 rounded-md px-3 py-2 bg-gray-700 text-white"
            />
          </div>
          
          <div className="flex space-x-3 pt-4">
            <button className="flex-1 bg-gray-700 text-white py-2 px-4 rounded-md hover:bg-gray-600 transition-colors">
              Save Draft
            </button>
            <button className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors">
              Place Order
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Orders Workspace</h1>
          <p className="text-gray-400">Manage purchase orders and supplier relationships</p>
        </div>
        <button 
          onClick={() => setShowPOCreation(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors flex items-center"
        >
          <PlusIcon className="w-5 h-5 mr-2" />
          Create PO
        </button>
      </div>

      {/* Filters */}
      <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
        <div className="flex flex-wrap gap-4">
          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium text-gray-300">Status:</label>
            <select className="border border-gray-600 rounded-md px-3 py-1 text-sm bg-gray-700 text-white">
              <option>All</option>
              <option>Draft</option>
              <option>Placed</option>
              <option>In Transit</option>
              <option>Delayed</option>
            </select>
          </div>
          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium text-gray-300">Risk:</label>
            <select className="border border-gray-600 rounded-md px-3 py-1 text-sm bg-gray-700 text-white">
              <option>All</option>
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
          </div>
          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium text-gray-300">Supplier:</label>
            <select className="border border-gray-600 rounded-md px-3 py-1 text-sm bg-gray-700 text-white">
              <option>All</option>
              <option>Tech Supplies Inc.</option>
              <option>Global Electronics</option>
              <option>Fast Parts Co.</option>
              <option>Quality Components</option>
            </select>
          </div>
          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium text-gray-300">Default Filter:</label>
            <button className="px-3 py-1 text-sm bg-red-900 text-red-300 rounded-md hover:bg-red-800 transition-colors">
              Needs Attention
            </button>
          </div>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-700">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">PO ID</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Supplier</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Items</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Quantity</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Status</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">ETA</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Risk</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Reliability</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Value</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-gray-800 divide-y divide-gray-700">
              {ordersData.map((order, index) => (
                <tr 
                  key={order.id} 
                  className={`hover:bg-gray-700 cursor-pointer ${
                    selectedRow === index ? 'bg-gray-700' : ''
                  } ${
                    order.risk === 'high' ? 'border-l-4 border-l-red-500' :
                    order.risk === 'medium' ? 'border-l-4 border-l-yellow-500' : ''
                  }`}
                  onClick={() => setSelectedRow(selectedRow === index ? null : index)}
                >
                  <td className="px-4 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-white">{order.id}</div>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <div className="text-sm text-white">{order.supplier}</div>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <div className="text-sm text-white">{order.itemsCount}</div>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <div className="text-sm text-white">{order.totalQuantity}</div>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    {getStatusBadge(order.status)}
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <div className="text-sm text-white">{order.eta}</div>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    {getRiskBadge(order.risk)}
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    {getReliabilityBadge(order.reliability)}
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <div className="text-sm text-white">{order.totalValue}</div>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <div className="flex space-x-2">
                      {order.status === 'draft' && (
                        <button className="text-blue-400 hover:text-blue-300 text-sm font-medium">
                          Edit
                        </button>
                      )}
                      {order.status === 'placed' && (
                        <button className="text-yellow-400 hover:text-yellow-300 text-sm font-medium">
                          Expedite
                        </button>
                      )}
                      {order.status === 'delayed' && (
                        <>
                          <button className="text-green-400 hover:text-green-300 text-sm font-medium">
                            Expedite
                          </button>
                          <button className="text-red-400 hover:text-red-300 text-sm font-medium">
                            Cancel
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Risk Assessment Panel */}
      <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
        <h3 className="text-lg font-medium text-white mb-4">Risk Assessment & Decision Support</h3>
        <div className="grid grid-cols-3 gap-6">
          <div className="bg-gray-700 p-3 rounded-md">
            <h4 className="font-medium text-white mb-2">Expedite Impact</h4>
            <p className="text-sm text-gray-300">Cost: +$200 • ETA: -3 days</p>
            <p className="text-sm text-gray-300">Service Level: +2.1%</p>
          </div>
          <div className="bg-gray-700 p-3 rounded-md">
            <h4 className="font-medium text-white mb-2">Split Order</h4>
            <p className="text-sm text-gray-300">Cost: +$150 • ETA: -2 days</p>
            <p className="text-sm text-gray-300">Service Level: +1.8%</p>
          </div>
          <div className="bg-gray-700 p-3 rounded-md">
            <h4 className="font-medium text-white mb-2">Cancel Order</h4>
            <p className="text-sm text-gray-300">Cost: -$800 • ETA: N/A</p>
            <p className="text-sm text-gray-300">Service Level: -5.2%</p>
          </div>
        </div>
      </div>

      {/* Supplier Performance */}
      <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
        <h3 className="text-lg font-medium text-white mb-4">Supplier Performance Insights</h3>
        <div className="grid grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium text-white mb-3">On-Time Delivery</h4>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-300">Tech Supplies Inc.</span>
                <span className="text-sm text-green-400">98%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-300">Global Electronics</span>
                <span className="text-sm text-yellow-400">85%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-300">Fast Parts Co.</span>
                <span className="text-sm text-red-400">72%</span>
              </div>
            </div>
          </div>
          <div>
            <h4 className="font-medium text-white mb-3">Quality Score</h4>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-300">Tech Supplies Inc.</span>
                <span className="text-sm text-green-400">4.8/5</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-300">Global Electronics</span>
                <span className="text-sm text-yellow-400">4.2/5</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-300">Fast Parts Co.</span>
                <span className="text-sm text-red-400">3.6/5</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showPOCreation && <POCreationModal />}
    </div>
  );
};

export default OrdersWorkspace;
