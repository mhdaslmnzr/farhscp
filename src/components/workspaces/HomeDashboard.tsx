import React, { useState } from 'react';
import { ArrowUpIcon, ArrowDownIcon, XCircleIcon, CheckCircleIcon } from '@heroicons/react/24/outline';

const HomeDashboard: React.FC = () => {
  const [showForecastModal, setShowForecastModal] = useState(false);
  const [showSupplyModal, setShowSupplyModal] = useState(false);
  const [forecastApproved, setForecastApproved] = useState(false);
  const [supplyCommitted, setSupplyCommitted] = useState(false);

  const kpis = [
    {
      title: 'Service Level',
      value: '94.2%',
      trend: 'up',
      change: '+2.1%',
      target: '95%',
      color: 'blue'
    },
    {
      title: 'Stockouts',
      value: '3',
      trend: 'down',
      change: '-2',
      target: '0',
      color: 'red'
    },
    {
      title: 'Forecast Accuracy',
      value: '87.5%',
      trend: 'up',
      change: '+1.8%',
      target: '90%',
      color: 'green'
    },
    {
      title: 'Days of Cover',
      value: '18.3',
      trend: 'down',
      change: '-1.2',
      target: '20',
      color: 'yellow'
    },
    {
      title: 'Cash in Stock',
      value: '$2.4M',
      trend: 'down',
      change: '-$120K',
      target: '$2.2M',
      color: 'purple'
    }
  ];

  const exceptions = [
    {
      type: 'Stockout Risk',
      count: 5,
      impact: '$45K',
      priority: 'high',
      action: 'Review Forecast'
    },
    {
      type: 'Overstock Risk',
      count: 3,
      impact: '$28K',
      priority: 'medium',
      action: 'Adjust Orders'
    },
    {
      type: 'Late Supplier',
      count: 2,
      impact: '$15K',
      priority: 'high',
      action: 'Expedite'
    }
  ];

  const planningSteps = [
    {
      step: 'Data Ready',
      status: 'completed',
      dueDate: 'Dec 15',
      owner: 'Data Team'
    },
    {
      step: 'Approve Forecast',
      status: 'pending',
      dueDate: 'Dec 18',
      owner: 'Sales Manager'
    },
    {
      step: 'Commit Supply',
      status: 'pending',
      dueDate: 'Dec 20',
      owner: 'Supply Manager'
    }
  ];

  return (
    <div className="p-6 space-y-6">
      {/* KPI Strip */}
      <div className="grid grid-cols-5 gap-4">
        {kpis.map((kpi, index) => (
          <div key={index} className="bg-gray-800 p-4 rounded-lg border border-gray-700">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-300">{kpi.title}</h3>
              <span className={`text-xs px-2 py-1 rounded-full ${
                kpi.trend === 'up' ? 'bg-green-900 text-green-300' : 'bg-red-900 text-red-300'
              }`}>
                {kpi.trend === 'up' ? <ArrowUpIcon className="w-3 h-3" /> : <ArrowDownIcon className="w-3 h-3" />}
              </span>
            </div>
            <div className="text-2xl font-bold text-white mb-1">{kpi.value}</div>
            <div className="flex items-center justify-between">
              <span className={`text-sm ${
                kpi.trend === 'up' ? 'text-green-400' : 'text-red-400'
              }`}>
                {kpi.change}
              </span>
              <span className="text-xs text-gray-400">Target: {kpi.target}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Planning Cadence Banner */}
      <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
        <h3 className="text-lg font-medium text-white mb-4">Planning Cadence</h3>
        <div className="flex space-x-4">
          {planningSteps.map((step, index) => (
            <div key={index} className="flex items-center space-x-3">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                step.status === 'completed' 
                  ? 'bg-green-900 text-green-300' 
                  : 'bg-yellow-900 text-yellow-300'
              }`}>
                {step.status === 'completed' ? '✓' : index + 1}
              </div>
              <div>
                <div className="text-sm font-medium text-white">{step.step}</div>
                <div className="text-xs text-gray-400">{step.dueDate} • {step.owner}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Exception Cards */}
      <div className="grid grid-cols-3 gap-4">
        {exceptions.map((exception, index) => (
          <div key={index} className="bg-gray-800 p-4 rounded-lg border border-gray-700">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-medium text-white">{exception.type}</h3>
              <span className={`px-2 py-1 text-xs rounded-full ${
                exception.priority === 'high' ? 'bg-red-900 text-red-300' : 'bg-yellow-900 text-yellow-300'
              }`}>
                {exception.priority}
              </span>
            </div>
            <div className="space-y-2 mb-4">
              <div className="text-2xl font-bold text-white">{exception.count} items</div>
              <div className="text-sm text-gray-400">Impact: {exception.impact}</div>
            </div>
            <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors">
              {exception.action}
            </button>
          </div>
        ))}
      </div>

      {/* This Month Panel */}
      <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
        <h3 className="text-lg font-medium text-white mb-4">This Month</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-gray-700 rounded-md">
            <div>
              <div className="font-medium text-white">Approve Forecast</div>
              <div className="text-sm text-gray-400">Due Dec 18 • Sales Manager</div>
            </div>
            <button 
              onClick={() => setShowForecastModal(true)}
              className={`px-4 py-2 rounded-md transition-colors ${
                forecastApproved 
                  ? 'bg-green-700 text-white cursor-not-allowed' 
                  : 'bg-green-600 text-white hover:bg-green-700'
              }`}
              disabled={forecastApproved}
            >
              {forecastApproved ? 'Approved ✓' : 'Approve'}
            </button>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-700 rounded-md">
            <div>
              <div className="font-medium text-white">Commit Supply</div>
              <div className="text-sm text-gray-400">Due Dec 20 • Supply Manager</div>
            </div>
            <button 
              onClick={() => setShowSupplyModal(true)}
              className={`px-4 py-2 rounded-md transition-colors ${
                supplyCommitted 
                  ? 'bg-blue-700 text-white cursor-not-allowed' 
                  : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}
              disabled={supplyCommitted}
            >
              {supplyCommitted ? 'Committed ✓' : 'Commit'}
            </button>
          </div>
        </div>
      </div>

      {/* Forecast Approval Modal */}
      {showForecastModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700 w-96 max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-medium text-white">Forecast Approval Summary</h3>
              <button
                onClick={() => setShowForecastModal(false)}
                className="text-gray-400 hover:text-white"
              >
                <XCircleIcon className="w-6 h-6" />
              </button>
            </div>
            
            <div className="space-y-4 mb-6">
              <div className="bg-gray-700 p-3 rounded-md">
                <h4 className="font-medium text-white mb-2">Key Changes This Month</h4>
                <div className="space-y-2 text-sm text-gray-300">
                  <div>• <span className="text-green-400">+15%</span> increase in Electronics category</div>
                  <div>• <span className="text-red-400">-8%</span> decrease in Seasonal items</div>
                  <div>• <span className="text-blue-400">+22%</span> promo uplift for Product A</div>
                </div>
              </div>
              
              <div className="bg-gray-700 p-3 rounded-md">
                <h4 className="font-medium text-white mb-2">Impact Analysis</h4>
                <div className="space-y-2 text-sm text-gray-300">
                  <div>• Service Level: <span className="text-green-400">94.2% → 95.8%</span></div>
                  <div>• Stockout Risk: <span className="text-red-400">5 → 2</span> items</div>
                  <div>• Cash in Stock: <span className="text-yellow-400">$2.4M → $2.6M</span></div>
                </div>
              </div>
            </div>
            
            <div className="flex space-x-3">
              <button
                onClick={() => setShowForecastModal(false)}
                className="flex-1 bg-gray-700 text-white py-2 px-4 rounded-md hover:bg-gray-600 transition-colors"
              >
                Review Further
              </button>
              <button
                onClick={() => {
                  setForecastApproved(true);
                  setShowForecastModal(false);
                }}
                className="flex-1 bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 transition-colors"
              >
                Approve Forecast
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Supply Commitment Modal */}
      {showSupplyModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700 w-96 max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-medium text-white">Supply Commitment Summary</h3>
              <button
                onClick={() => setShowSupplyModal(false)}
                className="text-gray-400 hover:text-white"
              >
                <XCircleIcon className="w-6 h-6" />
              </button>
            </div>
            
            <div className="space-y-4 mb-6">
              <div className="bg-gray-700 p-3 rounded-md">
                <h4 className="font-medium text-white mb-2">Supply Plan Overview</h4>
                <div className="space-y-2 text-sm text-gray-300">
                  <div>• <span className="text-green-400">12</span> confirmed POs for next month</div>
                  <div>• <span className="text-yellow-400">3</span> pending supplier confirmations</div>
                  <div>• <span className="text-blue-400">$180K</span> total commitment value</div>
                </div>
              </div>
              
              <div className="bg-gray-700 p-3 rounded-md">
                <h4 className="font-medium text-white mb-2">Risk Assessment</h4>
                <div className="space-y-2 text-sm text-gray-300">
                  <div>• <span className="text-green-400">Low</span> risk for 85% of items</div>
                  <div>• <span className="text-yellow-400">Medium</span> risk for 12% of items</div>
                  <div>• <span className="text-red-400">High</span> risk for 3% of items</div>
                </div>
              </div>
            </div>
            
            <div className="flex space-x-3">
              <button
                onClick={() => setShowSupplyModal(false)}
                className="flex-1 bg-gray-700 text-white py-2 px-4 rounded-md hover:bg-gray-600 transition-colors"
              >
                Review Further
              </button>
              <button
                onClick={() => {
                  setSupplyCommitted(true);
                  setShowSupplyModal(false);
                }}
                className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors"
              >
                Commit Supply
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HomeDashboard;
