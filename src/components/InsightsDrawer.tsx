import React, { useState } from 'react';
import { XMarkIcon } from '@heroicons/react/24/outline';

const InsightsDrawer: React.FC = () => {
  const [activeTab, setActiveTab] = useState('summary');
  const [isOpen, setIsOpen] = useState(true); // Default to open

  const tabs = [
    { id: 'summary', label: 'Summary' },
    { id: 'history', label: 'History' },
    { id: 'notes', label: 'Notes' },
  ];

  return (
    <div className="w-80 bg-black border-l border-gray-800 flex-shrink-0">
      <div className="p-4 border-b border-gray-800">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-medium text-white">Insights</h3>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-1 text-gray-400 hover:text-white transition-colors"
          >
            <XMarkIcon className="w-5 h-5" />
          </button>
        </div>
        
        <div className="flex space-x-1 mt-4">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-1 text-sm rounded-md transition-colors ${
                activeTab === tab.id
                  ? 'bg-gray-700 text-white'
                  : 'text-gray-400 hover:text-white hover:bg-gray-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>
      
      <div className="p-4">
        {activeTab === 'summary' && (
          <div className="space-y-4">
            <div className="bg-gray-800 p-3 rounded-md border border-gray-700">
              <h4 className="font-medium text-white">Quick Summary</h4>
              <p className="text-sm text-gray-300 mt-1">
                Select an item to see detailed insights and recommendations.
              </p>
            </div>
          </div>
        )}
        
        {activeTab === 'history' && (
          <div className="space-y-4">
            <div className="bg-gray-800 p-3 rounded-md border border-gray-700">
              <h4 className="font-medium text-white">Change History</h4>
              <p className="text-sm text-gray-300 mt-1">
                Track all modifications and approvals.
              </p>
            </div>
          </div>
        )}
        
        {activeTab === 'notes' && (
          <div className="space-y-4">
            <div className="bg-gray-800 p-3 rounded-md border border-gray-700">
              <h4 className="font-medium text-white">Notes & Comments</h4>
              <p className="text-sm text-gray-300 mt-1">
                Add context and collaboration notes.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default InsightsDrawer;
