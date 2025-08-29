import React, { useState } from 'react';
import { 
  CheckCircleIcon,
  ExclamationTriangleIcon,
  XCircleIcon,
  DocumentArrowUpIcon,
  DocumentArrowDownIcon,
  ClockIcon,
  InformationCircleIcon,
  ChartBarIcon,
  TruckIcon,
  CogIcon
} from '@heroicons/react/24/outline';

interface DataValidationRule {
  id: string;
  name: string;
  description: string;
  status: 'pass' | 'warning' | 'fail';
  details: string;
  impact: string;
  lastChecked: string;
}

interface DataQualityScore {
  overall: number;
  salesHistory: number;
  leadTimes: number;
  unitMapping: number;
  supplierInfo: number;
}

const DataControls: React.FC = () => {
  const [activeTab, setActiveTab] = useState('validation');
  const [showImportModal, setShowImportModal] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [importType, setImportType] = useState('sales-history');

  const dataQualityScore: DataQualityScore = {
    overall: 87,
    salesHistory: 95,
    leadTimes: 78,
    unitMapping: 92,
    supplierInfo: 85
  };

  const validationRules: DataValidationRule[] = [
    {
      id: 'VR-001',
      name: 'Sales History Completeness',
      description: 'Minimum 12 months of historical data required for all active SKUs',
      status: 'pass',
      details: 'All 45 active SKUs have 12+ months of data',
      impact: 'Enables accurate forecasting and trend analysis',
      lastChecked: '2024-12-20 10:30'
    },
    {
      id: 'VR-002',
      name: 'Lead Time Validation',
      description: 'All suppliers must have defined lead times for accurate planning',
      status: 'warning',
      details: '3 out of 12 suppliers missing lead time data',
      impact: 'May cause inaccurate safety stock calculations',
      lastChecked: '2024-12-20 10:30'
    },
    {
      id: 'VR-003',
      name: 'Unit Mapping Consistency',
      description: 'Consistent units across all items and locations',
      status: 'pass',
      details: 'All items use standardized units (pieces, kg, liters)',
      impact: 'Prevents calculation errors in inventory planning',
      lastChecked: '2024-12-20 10:30'
    },
    {
      id: 'VR-004',
      name: 'Supplier Information Completeness',
      description: 'Complete supplier contact and performance data',
      status: 'fail',
      details: '8 out of 12 suppliers missing performance metrics',
      impact: 'Cannot assess supplier reliability for expedite decisions',
      lastChecked: '2024-12-20 10:30'
    },
    {
      id: 'VR-005',
      name: 'ABC Classification Data',
      description: 'All items must have ABC classification for prioritization',
      status: 'pass',
      details: 'All 45 SKUs properly classified (A: 8, B: 15, C: 22)',
      impact: 'Enables focused attention on high-value items',
      lastChecked: '2024-12-20 10:30'
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pass':
        return <CheckCircleIcon className="w-5 h-5 text-green-400" />;
      case 'warning':
        return <ExclamationTriangleIcon className="w-5 h-5 text-yellow-400" />;
      case 'fail':
        return <XCircleIcon className="w-5 h-5 text-red-400" />;
      default:
        return <InformationCircleIcon className="w-5 h-5 text-gray-400" />;
    }
  };

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      pass: { bg: 'bg-green-900', text: 'text-green-300', label: 'Pass' },
      warning: { bg: 'bg-yellow-900', text: 'text-yellow-300', label: 'Warning' },
      fail: { bg: 'bg-red-900', text: 'text-red-300', label: 'Fail' }
    };

    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.warning;

    return (
      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${config.bg} ${config.text}`}>
        {config.label}
      </span>
    );
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-400';
    if (score >= 75) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getScoreBarColor = (score: number) => {
    if (score >= 90) return 'bg-green-500';
    if (score >= 75) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const ImportModal: React.FC = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-gray-800 p-6 rounded-lg border border-gray-700 w-96 max-h-[80vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-medium text-white">Import Data</h3>
          <button
            onClick={() => setShowImportModal(false)}
            className="text-gray-400 hover:text-white"
          >
            <XCircleIcon className="w-6 h-6" />
          </button>
        </div>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Data Type</label>
            <select 
              value={importType}
              onChange={(e) => setImportType(e.target.value)}
              className="w-full border border-gray-600 rounded-md px-3 py-2 bg-gray-700 text-white"
            >
              <option value="sales-history">Sales History</option>
              <option value="product-catalog">Product Catalog</option>
              <option value="supplier-info">Supplier Information</option>
              <option value="inventory-levels">Inventory Levels</option>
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
              <input
                type="file"
                accept=".csv,.xlsx,.xls"
                onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                className="hidden"
                id="file-upload"
              />
              <label htmlFor="file-upload" className="mt-2 bg-gray-700 text-white py-2 px-4 rounded-md hover:bg-gray-600 transition-colors cursor-pointer">
                Browse Files
              </label>
            </div>
            {selectedFile && (
              <div className="mt-2 p-2 bg-gray-700 rounded text-sm text-white">
                Selected: {selectedFile.name}
              </div>
            )}
          </div>
          
          <div className="flex space-x-3 pt-4">
            <button
              onClick={() => setShowImportModal(false)}
              className="flex-1 bg-gray-700 text-white py-2 px-4 rounded-md hover:bg-gray-600 transition-colors"
            >
              Cancel
            </button>
            <button 
              className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors"
              disabled={!selectedFile}
            >
              Import
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const ExportModal: React.FC = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-gray-800 p-6 rounded-lg border border-gray-700 w-96">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-medium text-white">Export Data</h3>
          <button
            onClick={() => setShowExportModal(false)}
            className="text-gray-400 hover:text-white"
          >
            <XCircleIcon className="w-6 h-6" />
          </button>
        </div>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Export Type</label>
            <select className="w-full border border-gray-600 rounded-md px-3 py-2 bg-gray-700 text-white">
              <option>Forecast Report</option>
              <option>Inventory Summary</option>
              <option>Order Status Report</option>
              <option>Exception Summary</option>
              <option>Data Quality Report</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Format</label>
            <div className="flex space-x-2">
              <button className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors">
                PDF
              </button>
              <button className="flex-1 bg-gray-700 text-white py-2 px-4 rounded-md hover:bg-gray-600 transition-colors">
                Excel
              </button>
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Date Range</label>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="date"
                className="border border-gray-600 rounded-md px-3 py-2 bg-gray-700 text-white text-sm"
                defaultValue="2024-01-01"
              />
              <input
                type="date"
                className="border border-gray-600 rounded-md px-3 py-2 bg-gray-700 text-white text-sm"
                defaultValue="2024-12-31"
              />
            </div>
          </div>
          
          <div className="flex space-x-3 pt-4">
            <button
              onClick={() => setShowExportModal(false)}
              className="flex-1 bg-gray-700 text-white py-2 px-4 rounded-md hover:bg-gray-600 transition-colors"
            >
              Cancel
            </button>
            <button className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors">
              Export
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderDataQuality = () => (
    <div className="space-y-6">
      {/* Overall Score */}
      <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
        <h3 className="text-lg font-medium text-white mb-4 flex items-center">
          <ChartBarIcon className="w-5 h-5 mr-2" />
          Data Quality Overview
        </h3>
        
        <div className="grid grid-cols-2 gap-6">
          <div className="text-center">
            <div className={`text-4xl font-bold ${getScoreColor(dataQualityScore.overall)}`}>
              {dataQualityScore.overall}%
            </div>
            <div className="text-sm text-gray-400">Overall Score</div>
            <div className="mt-2 w-full bg-gray-700 rounded-full h-2">
              <div 
                className={`h-2 rounded-full ${getScoreBarColor(dataQualityScore.overall)}`}
                style={{ width: `${dataQualityScore.overall}%` }}
              ></div>
            </div>
          </div>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-300">Sales History</span>
              <span className={`text-sm font-medium ${getScoreColor(dataQualityScore.salesHistory)}`}>
                {dataQualityScore.salesHistory}%
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-300">Lead Times</span>
              <span className={`text-sm font-medium ${getScoreColor(dataQualityScore.leadTimes)}`}>
                {dataQualityScore.leadTimes}%
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-300">Unit Mapping</span>
              <span className={`text-sm font-medium ${getScoreColor(dataQualityScore.unitMapping)}`}>
                {dataQualityScore.unitMapping}%
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-300">Supplier Info</span>
              <span className={`text-sm font-medium ${getScoreColor(dataQualityScore.supplierInfo)}`}>
                {dataQualityScore.supplierInfo}%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Data Readiness Status */}
      <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
        <h3 className="text-lg font-medium text-white mb-4 flex items-center">
          <CheckCircleIcon className="w-5 h-5 mr-2" />
          Data Readiness Status
        </h3>
        
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-gray-700 p-4 rounded-md text-center">
            <div className="text-2xl font-bold text-green-400 mb-1">✓</div>
            <div className="text-sm font-medium text-white">Data Ready</div>
            <div className="text-xs text-gray-400">All validations passed</div>
          </div>
          
          <div className="bg-gray-700 p-4 rounded-md text-center">
            <div className="text-2xl font-bold text-yellow-400 mb-1">⚠</div>
            <div className="text-sm font-medium text-white">Forecast Approval</div>
            <div className="text-xs text-gray-400">Pending review</div>
          </div>
          
          <div className="bg-gray-700 p-4 rounded-md text-center">
            <div className="text-2xl font-bold text-red-400 mb-1">✗</div>
            <div className="text-sm font-medium text-white">Supply Commit</div>
            <div className="text-xs text-gray-400">Cannot proceed</div>
          </div>
        </div>
        
        <div className="mt-4 p-3 bg-yellow-900 border border-yellow-700 rounded-md">
          <div className="flex items-center text-yellow-300 text-sm">
            <ExclamationTriangleIcon className="w-4 h-4 mr-2" />
            <span>Data quality score below 90% may affect forecast accuracy</span>
          </div>
        </div>
      </div>
    </div>
  );

  const renderValidationRules = () => (
    <div className="space-y-6">
      {/* Validation Summary */}
      <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
        <h3 className="text-lg font-medium text-white mb-4">Validation Rules Summary</h3>
        
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="text-center">
            <div className="text-2xl font-bold text-green-400">
              {validationRules.filter(r => r.status === 'pass').length}
            </div>
            <div className="text-sm text-gray-400">Passed</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-yellow-400">
              {validationRules.filter(r => r.status === 'warning').length}
            </div>
            <div className="text-sm text-gray-400">Warnings</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-red-400">
              {validationRules.filter(r => r.status === 'fail').length}
            </div>
            <div className="text-sm text-gray-400">Failed</div>
          </div>
        </div>
      </div>

      {/* Individual Rules */}
      <div className="space-y-4">
        {validationRules.map((rule) => (
          <div key={rule.id} className="bg-gray-800 p-6 rounded-lg border border-gray-700">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center space-x-3">
                {getStatusIcon(rule.status)}
                <div>
                  <h4 className="font-medium text-white">{rule.name}</h4>
                  <p className="text-sm text-gray-400">{rule.description}</p>
                </div>
              </div>
              {getStatusBadge(rule.status)}
            </div>
            
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-400">Details: </span>
                <span className="text-white">{rule.details}</span>
              </div>
              <div>
                <span className="text-gray-400">Impact: </span>
                <span className="text-white">{rule.impact}</span>
              </div>
            </div>
            
            <div className="mt-3 text-xs text-gray-500">
              Last checked: {rule.lastChecked}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderImportExport = () => (
    <div className="space-y-6">
      {/* Import/Export Actions */}
      <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
        <h3 className="text-lg font-medium text-white mb-4 flex items-center">
          <DocumentArrowUpIcon className="w-5 h-5 mr-2" />
          Data Import & Export
        </h3>
        
        <div className="grid grid-cols-2 gap-6">
          <div className="bg-gray-700 p-4 rounded-md">
            <h4 className="font-medium text-white mb-2 flex items-center">
              <DocumentArrowUpIcon className="w-4 h-4 mr-2" />
              Import Data
            </h4>
            <p className="text-sm text-gray-400 mb-3">Upload CSV/Excel files to populate your system</p>
            <button
              onClick={() => setShowImportModal(true)}
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors"
            >
              Import Data
            </button>
          </div>
          
          <div className="bg-gray-700 p-4 rounded-md">
            <h4 className="font-medium text-white mb-2 flex items-center">
              <DocumentArrowDownIcon className="w-4 h-4 mr-2" />
              Export Reports
            </h4>
            <p className="text-sm text-gray-400 mb-3">Download reports and data in various formats</p>
            <button
              onClick={() => setShowExportModal(true)}
              className="w-full bg-gray-600 text-white py-2 px-4 rounded-md hover:bg-gray-500 transition-colors"
            >
              Export Data
            </button>
          </div>
        </div>
      </div>

      {/* Sample Templates */}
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

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Data & Cadence Controls</h1>
          <p className="text-gray-400">Manage data quality, validation, and import/export operations</p>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
        <div className="flex space-x-1">
          <button
            onClick={() => setActiveTab('quality')}
            className={`flex items-center px-4 py-2 text-sm font-medium rounded-md transition-colors ${
              activeTab === 'quality'
                ? 'bg-gray-700 text-white'
                : 'text-gray-400 hover:text-white hover:bg-gray-700'
            }`}
          >
            <ChartBarIcon className="w-4 h-4 mr-2" />
            Data Quality
          </button>
          <button
            onClick={() => setActiveTab('validation')}
            className={`flex items-center px-4 py-2 text-sm font-medium rounded-md transition-colors ${
              activeTab === 'validation'
                ? 'bg-gray-700 text-white'
                : 'text-gray-400 hover:text-white hover:bg-gray-700'
            }`}
          >
            <CheckCircleIcon className="w-4 h-4 mr-2" />
            Validation Rules
          </button>
          <button
            onClick={() => setActiveTab('import')}
            className={`flex items-center px-4 py-2 text-sm font-medium rounded-md transition-colors ${
              activeTab === 'import'
                ? 'bg-gray-700 text-white'
                : 'text-gray-400 hover:text-white hover:bg-gray-700'
            }`}
          >
            <DocumentArrowUpIcon className="w-4 h-4 mr-2" />
            Import/Export
          </button>
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === 'quality' && renderDataQuality()}
      {activeTab === 'validation' && renderValidationRules()}
      {activeTab === 'import' && renderImportExport()}

      {showImportModal && <ImportModal />}
      {showExportModal && <ExportModal />}
    </div>
  );
};

export default DataControls;
