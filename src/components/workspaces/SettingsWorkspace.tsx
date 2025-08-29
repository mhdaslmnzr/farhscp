import React, { useState } from 'react';
import { 
  Cog6ToothIcon, 
  UserIcon, 
  CircleStackIcon, 
  BellIcon,
  EyeIcon,
  DocumentArrowUpIcon,
  DocumentArrowDownIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  ChartBarIcon,
  QuestionMarkCircleIcon
} from '@heroicons/react/24/outline';
import DataControls from '../DataControls';
import OnboardingSystem from '../OnboardingSystem';

const SettingsWorkspace: React.FC = () => {
  const [activeTab, setActiveTab] = useState('preferences');
  const [showImportModal, setShowImportModal] = useState(false);

  const tabs = [
    { id: 'preferences', label: 'User Preferences', icon: UserIcon },
    { id: 'data', label: 'Data Management', icon: CircleStackIcon },
    { id: 'system', label: 'System Config', icon: Cog6ToothIcon },
    { id: 'controls', label: 'Data Controls', icon: ChartBarIcon },
    { id: 'onboarding', label: 'Onboarding', icon: QuestionMarkCircleIcon }
  ];

  const ImportModal: React.FC = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-gray-800 p-6 rounded-lg border border-gray-700 w-96 max-h-[80vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-medium text-white">Import Data</h3>
          <button 
            onClick={() => setShowImportModal(false)}
            className="text-gray-400 hover:text-white"
          >
            <CheckCircleIcon className="w-6 h-6" />
          </button>
        </div>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Data Type</label>
            <select className="w-full border border-gray-600 rounded-md px-3 py-2 bg-gray-700 text-white">
              <option>Sales History</option>
              <option>Product Catalog</option>
              <option>Supplier Information</option>
              <option>Inventory Levels</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">File Format</label>
            <div className="flex space-x-2">
              <button className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors">
                CSV
              </button>
              <button className="flex-1 bg-gray-700 text-white py-2 px-4 rounded-md hover:bg-gray-600 transition-colors">
                Excel
              </button>
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Upload File</label>
            <div className="border-2 border-dashed border-gray-600 rounded-md p-6 text-center">
              <DocumentArrowUpIcon className="w-8 h-8 text-gray-400 mx-auto mb-2" />
              <p className="text-sm text-gray-400">Drag and drop file here or click to browse</p>
              <button className="mt-2 bg-gray-700 text-white py-2 px-4 rounded-md hover:bg-gray-600 transition-colors">
                Browse Files
              </button>
            </div>
          </div>
          
          <div className="flex space-x-3 pt-4">
            <button className="flex-1 bg-gray-700 text-white py-2 px-4 rounded-md hover:bg-gray-600 transition-colors">
              Cancel
            </button>
            <button className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors">
              Import
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderPreferences = () => (
    <div className="space-y-6">
      {/* Interface Customization */}
      <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
        <h3 className="text-lg font-medium text-white mb-4 flex items-center">
          <EyeIcon className="w-5 h-5 mr-2" />
          Interface Customization
        </h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-300">Theme</span>
            <select className="border border-gray-600 rounded-md px-3 py-1 text-sm bg-gray-700 text-white">
              <option>Dark (Current)</option>
              <option>Light</option>
              <option>Auto</option>
            </select>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-300">Font Size</span>
            <select className="border border-gray-600 rounded-md px-3 py-1 text-sm bg-gray-700 text-white">
              <option>Small</option>
              <option>Medium (Current)</option>
              <option>Large</option>
            </select>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-300">Grid Density</span>
            <select className="border border-gray-600 rounded-md px-3 py-1 text-sm bg-gray-700 text-white">
              <option>Compact</option>
              <option>Standard (Current)</option>
              <option>Relaxed</option>
            </select>
          </div>
        </div>
      </div>

      {/* Notification Settings */}
      <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
        <h3 className="text-lg font-medium text-white mb-4 flex items-center">
          <BellIcon className="w-5 h-5 mr-2" />
          Notification Settings
        </h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-300">Email Notifications</span>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-300">Browser Notifications</span>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-300">Exception Alerts</span>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
        </div>
      </div>

      {/* Display Preferences */}
      <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
        <h3 className="text-lg font-medium text-white mb-4">Display Preferences</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-300">Show ABC Classification</span>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-300">Show Sparkline Charts</span>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-300">Auto-refresh Data</span>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" />
              <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
        </div>
      </div>
    </div>
  );

  const renderDataManagement = () => (
    <div className="space-y-6">
      {/* Import/Export */}
      <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
        <h3 className="text-lg font-medium text-white mb-4 flex items-center">
          <DocumentArrowUpIcon className="w-5 h-5 mr-2" />
          Import/Export
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gray-700 p-4 rounded-md">
            <h4 className="font-medium text-white mb-2">Import Data</h4>
            <p className="text-sm text-gray-400 mb-3">Upload CSV/Excel files to populate your system</p>
            <button 
              onClick={() => setShowImportModal(true)}
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors"
            >
              Import Data
            </button>
          </div>
          <div className="bg-gray-700 p-4 rounded-md">
            <h4 className="font-medium text-white mb-2">Export Data</h4>
            <p className="text-sm text-gray-400 mb-3">Download your data in various formats</p>
            <button className="w-full bg-gray-600 text-white py-2 px-4 rounded-md hover:bg-gray-500 transition-colors">
              Export Data
            </button>
          </div>
        </div>
      </div>

      {/* Data Validation */}
      <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
        <h3 className="text-lg font-medium text-white mb-4">Data Validation Rules</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-3 bg-gray-700 rounded-md">
            <div>
              <span className="text-sm font-medium text-white">Sales History Completeness</span>
              <p className="text-xs text-gray-400">Minimum 12 months of data required</p>
            </div>
            <span className="text-sm text-green-400">✓ Valid</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-700 rounded-md">
            <div>
              <span className="text-sm font-medium text-white">Lead Time Validation</span>
              <p className="text-xs text-gray-400">All suppliers must have lead times</p>
            </div>
            <span className="text-sm text-green-400">✓ Valid</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-700 rounded-md">
            <div>
              <span className="text-sm font-medium text-white">Unit Mapping</span>
              <p className="text-xs text-gray-400">Consistent units across all items</p>
            </div>
            <span className="text-sm text-yellow-400">⚠ Warning</span>
          </div>
        </div>
      </div>

      {/* Sample Data Templates */}
      <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
        <h3 className="text-lg font-medium text-white mb-4">Sample Data Templates</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-gray-700 rounded-md">
            <div>
              <span className="text-sm font-medium text-white">Sales History Template</span>
              <p className="text-xs text-gray-400">CSV format with required columns</p>
            </div>
            <button className="text-blue-400 hover:text-blue-300 text-sm font-medium">
              Download
            </button>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-700 rounded-md">
            <div>
              <span className="text-sm font-medium text-white">Product Catalog Template</span>
              <p className="text-xs text-gray-400">Excel format with item details</p>
            </div>
            <button className="text-blue-400 hover:text-blue-300 text-sm font-medium">
              Download
            </button>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-700 rounded-md">
            <div>
              <span className="text-sm font-medium text-white">Supplier Information Template</span>
              <p className="text-xs text-gray-400">CSV format with contact details</p>
            </div>
            <button className="text-blue-400 hover:text-blue-300 text-sm font-medium">
              Download
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderSystemConfig = () => (
    <div className="space-y-6">
      {/* Default Values */}
      <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
        <h3 className="text-lg font-medium text-white mb-4">Default Values for New Items</h3>
        <div className="grid grid-cols-2 gap-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-300">Default Service Level</span>
              <input 
                type="number" 
                defaultValue={95}
                className="w-20 border border-gray-600 rounded px-2 py-1 text-sm bg-gray-700 text-white"
              />
              <span className="text-sm text-gray-400">%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-300">Default Lead Time</span>
              <input 
                type="number" 
                defaultValue={14}
                className="w-20 border border-gray-600 rounded px-2 py-1 text-sm bg-gray-700 text-white"
              />
              <span className="text-sm text-gray-400">days</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-300">Safety Buffer</span>
              <input 
                type="number" 
                defaultValue={3}
                className="w-20 border border-gray-600 rounded px-2 py-1 text-sm bg-gray-700 text-white"
              />
              <span className="text-sm text-gray-400">days</span>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-300">ABC Threshold A</span>
              <input 
                type="number" 
                defaultValue={80}
                className="w-20 border border-gray-600 rounded px-2 py-1 text-sm bg-gray-700 text-white"
              />
              <span className="text-sm text-gray-400">%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-300">ABC Threshold B</span>
              <input 
                type="number" 
                defaultValue={95}
                className="w-20 border border-gray-600 rounded px-2 py-1 text-sm bg-gray-700 text-white"
              />
              <span className="text-sm text-gray-400">%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-300">Forecast Periods</span>
              <input 
                type="number" 
                defaultValue={12}
                className="w-20 border border-gray-600 rounded px-2 py-1 text-sm bg-gray-700 text-white"
              />
              <span className="text-sm text-gray-400">months</span>
            </div>
          </div>
        </div>
      </div>

      {/* Business Rules */}
      <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
        <h3 className="text-lg font-medium text-white mb-4">Business Rules Configuration</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-300">Auto-approve forecasts below MAPE threshold</span>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" />
              <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-300">Require approval for service level changes &gt;5%</span>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-300">Auto-create POs for stockout risks</span>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" />
              <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
        </div>
      </div>

      {/* Workflow Settings */}
      <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
        <h3 className="text-lg font-medium text-white mb-4">Workflow Settings</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-300">Planning Cycle Frequency</span>
            <select className="border border-gray-600 rounded-md px-3 py-1 text-sm bg-gray-700 text-white">
              <option>Weekly</option>
              <option>Bi-weekly (Current)</option>
              <option>Monthly</option>
            </select>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-300">Approval Workflow</span>
            <select className="border border-gray-600 rounded-md px-3 py-1 text-sm bg-gray-700 text-white">
              <option>Single Level</option>
              <option>Two Level (Current)</option>
              <option>Three Level</option>
            </select>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-300">Exception Escalation</span>
            <select className="border border-gray-600 rounded-md px-3 py-1 text-sm bg-gray-700 text-white">
              <option>24 hours</option>
              <option>48 hours (Current)</option>
              <option>72 hours</option>
            </select>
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
          <h1 className="text-2xl font-bold text-white">Settings Workspace</h1>
          <p className="text-gray-400">Configure application preferences and system settings</p>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
        <div className="flex space-x-1">
          {tabs.map((tab) => {
            const IconComponent = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                  activeTab === tab.id
                    ? 'bg-gray-700 text-white'
                    : 'text-gray-400 hover:text-white hover:bg-gray-700'
                }`}
              >
                <IconComponent className="w-4 h-4 mr-2" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === 'preferences' && renderPreferences()}
      {activeTab === 'data' && renderDataManagement()}
      {activeTab === 'system' && renderSystemConfig()}
      {activeTab === 'controls' && <DataControls />}
      {activeTab === 'onboarding' && <OnboardingSystem />}

      {showImportModal && <ImportModal />}
    </div>
  );
};

export default SettingsWorkspace;
