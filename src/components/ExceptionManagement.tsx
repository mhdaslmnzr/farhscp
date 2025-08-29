import React, { useState } from 'react';
import { 
  ExclamationTriangleIcon, 
  ClockIcon, 
  CheckCircleIcon,
  XCircleIcon,
  ArrowRightIcon,
  InformationCircleIcon,
  CurrencyDollarIcon,
  ChartBarIcon
} from '@heroicons/react/24/outline';

interface Exception {
  id: string;
  type: 'stockout' | 'overstock' | 'late-supplier' | 'policy-violation';
  severity: 'low' | 'medium' | 'high';
  title: string;
  description: string;
  costImpact: number;
  itemId: string;
  location: string;
  timestamp: string;
  status: 'open' | 'in-progress' | 'resolved' | 'snoozed';
  assignedTo?: string;
  snoozeUntil?: string;
}

const ExceptionManagement: React.FC = () => {
  const [selectedException, setSelectedException] = useState<Exception | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [showSnoozeModal, setShowSnoozeModal] = useState(false);
  const [snoozeDate, setSnoozeDate] = useState('');
  const [showDeepLinkModal, setShowDeepLinkModal] = useState(false);
  const [deepLinkTarget, setDeepLinkTarget] = useState<{workspace: string, itemId: string} | null>(null);

  const exceptions: Exception[] = [
    {
      id: 'EX-001',
      type: 'stockout',
      severity: 'high',
      title: 'Product A - Stockout Risk',
      description: 'Current inventory will deplete in 2 days based on forecast demand',
      costImpact: 2500,
      itemId: 'PROD-A-001',
      location: 'Main Warehouse',
      timestamp: '2024-12-20 09:30',
      status: 'open'
    },
    {
      id: 'EX-002',
      type: 'overstock',
      severity: 'medium',
      title: 'Product B - Overstock Risk',
      description: 'Inventory levels exceed 120% of forecast demand for next 3 months',
      costImpact: 1800,
      itemId: 'PROD-B-002',
      location: 'Main Warehouse',
      timestamp: '2024-12-20 08:15',
      status: 'in-progress',
      assignedTo: 'John Smith'
    },
    {
      id: 'EX-003',
      type: 'late-supplier',
      severity: 'high',
      title: 'Supplier Delay - Tech Supplies Inc.',
      description: 'PO-001 delayed by 5 days, affecting Product C availability',
      costImpact: 3200,
      itemId: 'PROD-C-003',
      location: 'Main Warehouse',
      timestamp: '2024-12-19 16:45',
      status: 'open'
    },
    {
      id: 'EX-004',
      type: 'policy-violation',
      severity: 'low',
      title: 'Service Level Below Target',
      description: 'Product D service level at 87%, below target of 95%',
      costImpact: 800,
      itemId: 'PROD-D-004',
      location: 'Main Warehouse',
      timestamp: '2024-12-19 14:20',
      status: 'resolved'
    }
  ];

  const getExceptionIcon = (type: string) => {
    switch (type) {
      case 'stockout':
        return <ExclamationTriangleIcon className="w-5 h-5 text-red-400" />;
      case 'overstock':
        return <ChartBarIcon className="w-5 h-5 text-yellow-400" />;
      case 'late-supplier':
        return <ClockIcon className="w-5 h-5 text-orange-400" />;
      case 'policy-violation':
        return <InformationCircleIcon className="w-5 h-5 text-blue-400" />;
      default:
        return <ExclamationTriangleIcon className="w-5 h-5 text-gray-400" />;
    }
  };

  const getDeepLinkTarget = (exception: Exception) => {
    switch (exception.type) {
      case 'stockout':
      case 'overstock':
        return { workspace: 'inventory', itemId: exception.itemId };
      case 'late-supplier':
        return { workspace: 'orders', itemId: exception.itemId };
      case 'policy-violation':
        return { workspace: 'inventory', itemId: exception.itemId };
      default:
        return null;
    }
  };

  const handleDeepLink = (exception: Exception) => {
    const target = getDeepLinkTarget(exception);
    if (target) {
      setDeepLinkTarget(target);
      setShowDeepLinkModal(true);
    }
  };

  const getSeverityBadge = (severity: string) => {
    const severityConfig = {
      low: { bg: 'bg-green-900', text: 'text-green-300', label: 'Low' },
      medium: { bg: 'bg-yellow-900', text: 'text-yellow-300', label: 'Medium' },
      high: { bg: 'bg-red-900', text: 'text-red-300', label: 'High' }
    };

    const config = severityConfig[severity as keyof typeof severityConfig] || severityConfig.medium;

    return (
      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${config.bg} ${config.text}`}>
        {config.label}
      </span>
    );
  };

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      open: { bg: 'bg-red-900', text: 'text-red-300', label: 'Open' },
      'in-progress': { bg: 'bg-yellow-900', text: 'text-yellow-300', label: 'In Progress' },
      resolved: { bg: 'bg-green-900', text: 'text-green-300', label: 'Resolved' },
      snoozed: { bg: 'bg-gray-700', text: 'text-gray-300', label: 'Snoozed' }
    };

    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.open;

    return (
      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${config.bg} ${config.text}`}>
        {config.label}
      </span>
    );
  };

  const getPrimaryAction = (exception: Exception) => {
    switch (exception.type) {
      case 'stockout':
        return (
          <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors flex items-center">
            <ArrowRightIcon className="w-4 h-4 mr-2" />
            Create PO
          </button>
        );
      case 'overstock':
        return (
          <button className="bg-yellow-600 text-white px-4 py-2 rounded-md hover:bg-yellow-700 transition-colors flex items-center">
            <ArrowRightIcon className="w-4 h-4 mr-2" />
            Review Forecast
          </button>
        );
      case 'late-supplier':
        return (
          <button className="bg-orange-600 text-white px-4 py-2 rounded-md hover:bg-orange-700 transition-colors flex items-center">
            <ArrowRightIcon className="w-4 h-4 mr-2" />
            Expedite Order
          </button>
        );
      case 'policy-violation':
        return (
          <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors flex items-center">
            <ArrowRightIcon className="w-4 h-4 mr-2" />
            Adjust Policy
          </button>
        );
      default:
        return null;
    }
  };

  const filteredExceptions = exceptions.filter(exception => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'open') return exception.status === 'open';
    if (activeFilter === 'high') return exception.severity === 'high';
    if (activeFilter === 'stockout') return exception.type === 'stockout';
    return true;
  });

  const SnoozeModal: React.FC = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-gray-800 p-6 rounded-lg border border-gray-700 w-96">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-medium text-white">Snooze Exception</h3>
          <button 
            onClick={() => setShowSnoozeModal(false)}
            className="text-gray-400 hover:text-white"
          >
            <XCircleIcon className="w-6 h-6" />
          </button>
        </div>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Snooze Until</label>
            <input 
              type="datetime-local" 
              value={snoozeDate}
              onChange={(e) => setSnoozeDate(e.target.value)}
              className="w-full border border-gray-600 rounded-md px-3 py-2 bg-gray-700 text-white"
            />
          </div>
          
          <div className="flex space-x-3 pt-4">
            <button 
              onClick={() => setShowSnoozeModal(false)}
              className="flex-1 bg-gray-700 text-white py-2 px-4 rounded-md hover:bg-gray-600 transition-colors"
            >
              Cancel
            </button>
            <button className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors">
              Snooze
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
          <h1 className="text-2xl font-bold text-white">Exception Management</h1>
          <p className="text-gray-400">Centralized exception handling and resolution</p>
        </div>
        <div className="flex items-center space-x-4">
          <span className="text-sm text-gray-300">
            Total: {exceptions.length} • Open: {exceptions.filter(e => e.status === 'open').length}
          </span>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setActiveFilter('all')}
            className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
              activeFilter === 'all'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
          >
            All Exceptions
          </button>
          <button
            onClick={() => setActiveFilter('open')}
            className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
              activeFilter === 'open'
                ? 'bg-red-600 text-white'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
          >
            Open Only
          </button>
          <button
            onClick={() => setActiveFilter('high')}
            className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
              activeFilter === 'high'
                ? 'bg-red-600 text-white'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
          >
            High Severity
          </button>
          <button
            onClick={() => setActiveFilter('stockout')}
            className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
              activeFilter === 'stockout'
                ? 'bg-orange-600 text-white'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
          >
            Stockout Risks
          </button>
        </div>
      </div>

      {/* Exceptions List */}
      <div className="space-y-4">
        {filteredExceptions.map((exception) => (
          <div
            key={exception.id}
            className={`bg-gray-800 rounded-lg border border-gray-700 overflow-hidden cursor-pointer transition-all hover:border-gray-600 ${
              selectedException?.id === exception.id ? 'ring-2 ring-blue-500' : ''
            }`}
            onClick={() => setSelectedException(selectedException?.id === exception.id ? null : exception)}
          >
            {/* Exception Header */}
            <div className="p-4 border-b border-gray-700">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  {getExceptionIcon(exception.type)}
                  <div>
                    <h3 className="text-sm font-medium text-white">{exception.title}</h3>
                    <p className="text-xs text-gray-400">{exception.itemId} • {exception.location}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  {getSeverityBadge(exception.severity)}
                  {getStatusBadge(exception.status)}
                  <span className="text-sm text-gray-400">{exception.timestamp}</span>
                </div>
              </div>
            </div>

            {/* Three-Block Layout - Only show when selected */}
            {selectedException?.id === exception.id && (
              <div className="p-4 space-y-4">
                {/* Block 1: Cause */}
                <div className="bg-gray-700 p-4 rounded-md">
                  <h4 className="font-medium text-white mb-2 flex items-center">
                    <InformationCircleIcon className="w-4 h-4 mr-2 text-blue-400" />
                    Cause & Context
                  </h4>
                  <p className="text-sm text-gray-300 mb-3">{exception.description}</p>
                  <div className="flex items-center justify-between text-xs text-gray-400">
                    <span>Item: {exception.itemId}</span>
                    <span>Location: {exception.location}</span>
                    {exception.assignedTo && <span>Assigned: {exception.assignedTo}</span>}
                  </div>
                </div>

                {/* Block 2: Recommendation */}
                <div className="bg-gray-700 p-4 rounded-md">
                  <h4 className="font-medium text-white mb-3 flex items-center">
                    <ArrowRightIcon className="w-4 h-4 mr-2 text-green-400" />
                    Recommended Action
                  </h4>
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-300">
                      {exception.type === 'stockout' && 'Create purchase order to prevent stockout'}
                      {exception.type === 'overstock' && 'Review forecast and adjust inventory levels'}
                      {exception.type === 'late-supplier' && 'Expedite order or find alternative supplier'}
                      {exception.type === 'policy-violation' && 'Adjust service level or safety stock policy'}
                    </div>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setShowSnoozeModal(true);
                        }}
                        className="px-3 py-1 text-sm bg-gray-600 text-white rounded-md hover:bg-gray-500 transition-colors"
                      >
                        Snooze
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeepLink(exception);
                        }}
                        className="px-3 py-1 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-500 transition-colors"
                      >
                        View Item
                      </button>
                      {getPrimaryAction(exception)}
                    </div>
                  </div>
                </div>

                {/* Block 3: Impact */}
                <div className="bg-gray-700 p-4 rounded-md">
                  <h4 className="font-medium text-white mb-3 flex items-center">
                    <CurrencyDollarIcon className="w-4 h-4 mr-2 text-red-400" />
                    Business Impact
                  </h4>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center">
                      <div className="text-lg font-semibold text-red-400">${exception.costImpact.toLocaleString()}</div>
                      <div className="text-xs text-gray-400">Cost Impact</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-semibold text-yellow-400">
                        {exception.severity === 'high' ? 'Critical' : exception.severity === 'medium' ? 'Moderate' : 'Low'}
                      </div>
                      <div className="text-xs text-gray-400">Priority</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-semibold text-blue-400">
                        {exception.status === 'open' ? 'Immediate' : exception.status === 'in-progress' ? 'Ongoing' : 'Resolved'}
                      </div>
                      <div className="text-xs text-gray-400">Status</div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {showSnoozeModal && <SnoozeModal />}
      
      {/* Deep Link Modal */}
      {showDeepLinkModal && deepLinkTarget && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700 w-96">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-medium text-white">Navigate to Item</h3>
              <button 
                onClick={() => setShowDeepLinkModal(false)}
                className="text-gray-400 hover:text-white"
              >
                <XCircleIcon className="w-6 h-6" />
              </button>
            </div>
            
            <div className="space-y-4">
              <div className="bg-gray-700 p-4 rounded-md">
                <h4 className="font-medium text-white mb-2">Item Details</h4>
                <div className="space-y-2 text-sm text-gray-300">
                  <div>Item ID: <span className="text-white">{deepLinkTarget.itemId}</span></div>
                  <div>Workspace: <span className="text-white capitalize">{deepLinkTarget.workspace}</span></div>
                  <div>Action: Navigate to {deepLinkTarget.workspace} workspace and highlight this item</div>
                </div>
              </div>
              
              <div className="flex space-x-3 pt-4">
                <button 
                  onClick={() => setShowDeepLinkModal(false)}
                  className="flex-1 bg-gray-700 text-white py-2 px-4 rounded-md hover:bg-gray-600 transition-colors"
                >
                  Cancel
                </button>
                <button className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-500 transition-colors">
                  Navigate
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExceptionManagement;
