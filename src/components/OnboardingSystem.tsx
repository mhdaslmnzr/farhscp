import React, { useState } from 'react';
import { 
  CheckCircleIcon,
  ExclamationTriangleIcon,
  InformationCircleIcon,
  DocumentArrowUpIcon,
  ClockIcon,
  CogIcon,
  QuestionMarkCircleIcon,
  XCircleIcon,
  ArrowRightIcon,
  BookOpenIcon,
  LightBulbIcon,
  ChartBarIcon
} from '@heroicons/react/24/outline';

interface OnboardingStep {
  id: string;
  title: string;
  description: string;
  status: 'pending' | 'in-progress' | 'completed' | 'skipped';
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  action?: string;
  estimatedTime: string;
  helpText: string;
}

interface HelpTopic {
  id: string;
  title: string;
  content: string;
  relatedTo: string[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
}

const OnboardingSystem: React.FC = () => {
  const [activeTab, setActiveTab] = useState('checklist');
  const [showHelpModal, setShowHelpModal] = useState(false);
  const [selectedHelpTopic, setSelectedHelpTopic] = useState<HelpTopic | null>(null);
  const [showSampleDataModal, setShowSampleDataModal] = useState(false);

  const onboardingSteps: OnboardingStep[] = [
    {
      id: 'step-1',
      title: 'Import Sales History',
      description: 'Upload your historical sales data to enable accurate forecasting',
      status: 'completed',
      icon: DocumentArrowUpIcon,
      action: 'Import Data',
      estimatedTime: '5-10 minutes',
      helpText: 'Upload CSV/Excel files with columns: Date, SKU, Quantity, Location. Minimum 12 months of data recommended.'
    },
    {
      id: 'step-2',
      title: 'Configure Lead Times',
      description: 'Set lead times for each supplier to calculate accurate safety stock levels',
      status: 'in-progress',
      icon: ClockIcon,
      action: 'Configure',
      estimatedTime: '10-15 minutes',
      helpText: 'Define lead times in days for each supplier-item combination. This affects safety stock calculations and reorder points.'
    },
    {
      id: 'step-3',
      title: 'Set Service Levels',
      description: 'Configure target service levels for different product categories',
      status: 'pending',
      icon: CogIcon,
      action: 'Configure',
      estimatedTime: '5-10 minutes',
      helpText: 'Set service level targets (90-98%) for different product categories. Higher levels increase safety stock and costs.'
    },
    {
      id: 'step-4',
      title: 'Review ABC Classification',
      description: 'Verify automatic ABC classification or set custom thresholds',
      status: 'pending',
      icon: ChartBarIcon,
      action: 'Review',
      estimatedTime: '5 minutes',
      helpText: 'ABC classification helps prioritize high-value items. A items (top 20%) get most attention, C items (bottom 50%) get standard treatment.'
    },
    {
      id: 'step-5',
      title: 'Validate Data Quality',
      description: 'Run data validation to ensure all required information is complete',
      status: 'pending',
      icon: CheckCircleIcon,
      action: 'Validate',
      estimatedTime: '2-3 minutes',
      helpText: 'Check data completeness, consistency, and quality. All validations must pass before proceeding with planning.'
    }
  ];

  const helpTopics: HelpTopic[] = [
    {
      id: 'forecast-adjustments',
      title: 'Forecast Adjustments',
      content: `Forecast adjustments allow you to modify baseline forecasts based on business knowledge, promotions, or market changes.

**Key Concepts:**
• **Baseline Forecast**: System-generated forecast using historical data
• **Adjusted Forecast**: Your modified version incorporating business insights
• **Confidence Level**: How certain you are about the adjustment
• **Impact Preview**: See how changes affect service levels and inventory

**Best Practices:**
• Start with small adjustments and monitor results
• Document reasons for significant changes
• Use the confidence slider to indicate uncertainty
• Review MAPE (Mean Absolute Percentage Error) to validate accuracy`,
      relatedTo: ['forecast', 'planning', 'adjustments'],
      difficulty: 'beginner'
    },
    {
      id: 'safety-stock',
      title: 'Safety Stock Calculation',
      content: `Safety stock protects against demand variability and supply uncertainty.

**Formula:**
Safety Stock = Z × √(Lead Time × Demand Variance + Demand² × Lead Time Variance)

**Where:**
• **Z**: Service level factor (1.28 for 90%, 1.65 for 95%, 2.33 for 99%)
• **Lead Time**: Time from order to delivery
• **Demand Variance**: Variability in daily/weekly demand
• **Lead Time Variance**: Variability in supplier delivery times

**Factors Affecting Safety Stock:**
• Higher service level = More safety stock
• Longer lead times = More safety stock
• More demand variability = More safety stock
• More supply uncertainty = More safety stock

**Trade-offs:**
• Higher service levels increase customer satisfaction
• But also increase inventory costs and cash tied up`,
      relatedTo: ['inventory', 'safety-stock', 'service-level'],
      difficulty: 'intermediate'
    },
    {
      id: 'reorder-point',
      title: 'Reorder Point (ROP)',
      content: `The reorder point is when to place an order to avoid stockouts.

**Formula:**
Reorder Point = (Average Daily Demand × Lead Time) + Safety Stock

**Example:**
• Average daily demand: 10 units
• Lead time: 14 days
• Safety stock: 50 units
• ROP = (10 × 14) + 50 = 190 units

**When to Order:**
• Place order when on-hand inventory reaches 190 units
• Order quantity should cover demand until next order arrives
• Consider economic order quantity (EOQ) for optimal ordering

**Benefits:**
• Prevents stockouts during lead time
• Maintains service level targets
• Optimizes inventory investment`,
      relatedTo: ['inventory', 'reorder-point', 'ordering'],
      difficulty: 'beginner'
    },
    {
      id: 'mape-explanation',
      title: 'MAPE (Mean Absolute Percentage Error)',
      content: `MAPE measures forecast accuracy as a percentage.

**Formula:**
MAPE = (Σ|Actual - Forecast| / Actual) × 100

**Interpretation:**
• **< 10%**: Excellent accuracy
• **10-20%**: Good accuracy
• **20-30%**: Fair accuracy
• **> 30%**: Poor accuracy

**Why MAPE Matters:**
• Lower MAPE = Better forecasts = Better planning
• High MAPE may indicate:
  - Insufficient historical data
  - Seasonal patterns not captured
  - Market changes not reflected
  - Data quality issues

**Improving MAPE:**
• Use more historical data (12+ months)
• Consider seasonal adjustments
• Review and adjust forecasts regularly
• Validate data quality`,
      relatedTo: ['forecast', 'accuracy', 'mape', 'planning'],
      difficulty: 'intermediate'
    }
  ];

  const getStepStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircleIcon className="w-6 h-6 text-green-400" />;
      case 'in-progress':
        return <ExclamationTriangleIcon className="w-6 h-6 text-yellow-400" />;
      case 'pending':
        return <InformationCircleIcon className="w-6 h-6 text-gray-400" />;
      case 'skipped':
        return <XCircleIcon className="w-6 h-6 text-gray-500" />;
      default:
        return <InformationCircleIcon className="w-6 h-6 text-gray-400" />;
    }
  };

  const getStepStatusBadge = (status: string) => {
    const statusConfig = {
      completed: { bg: 'bg-green-900', text: 'text-green-300', label: 'Completed' },
      'in-progress': { bg: 'bg-yellow-900', text: 'text-yellow-300', label: 'In Progress' },
      pending: { bg: 'bg-gray-700', text: 'text-gray-300', label: 'Pending' },
      skipped: { bg: 'bg-gray-600', text: 'text-gray-400', label: 'Skipped' }
    };

    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.pending;

    return (
      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${config.bg} ${config.text}`}>
        {config.label}
      </span>
    );
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner':
        return 'text-green-400';
      case 'intermediate':
        return 'text-yellow-400';
      case 'advanced':
        return 'text-red-400';
      default:
        return 'text-gray-400';
    }
  };

  const HelpModal: React.FC = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-gray-800 p-6 rounded-lg border border-gray-700 w-4/5 max-w-4xl max-h-[80vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-medium text-white flex items-center">
            <BookOpenIcon className="w-5 h-5 mr-2" />
            {selectedHelpTopic?.title}
          </h3>
          <button
            onClick={() => setShowHelpModal(false)}
            className="text-gray-400 hover:text-white"
          >
            <XCircleIcon className="w-6 h-6" />
          </button>
        </div>
        
        {selectedHelpTopic && (
          <div className="space-y-4">
            <div className="flex items-center space-x-4 text-sm">
              <span className={`px-2 py-1 rounded-full bg-gray-700 text-white ${getDifficultyColor(selectedHelpTopic.difficulty)}`}>
                {selectedHelpTopic.difficulty.charAt(0).toUpperCase() + selectedHelpTopic.difficulty.slice(1)}
              </span>
              <span className="text-gray-400">
                Related to: {selectedHelpTopic.relatedTo.join(', ')}
              </span>
            </div>
            
            <div className="prose prose-invert max-w-none">
              <div className="whitespace-pre-line text-sm text-gray-300 leading-relaxed">
                {selectedHelpTopic.content}
              </div>
            </div>
            
            <div className="pt-4 border-t border-gray-700">
              <button
                onClick={() => setShowHelpModal(false)}
                className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
              >
                Got it, thanks!
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  const SampleDataModal: React.FC = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-gray-800 p-6 rounded-lg border border-gray-700 w-4/5 max-w-4xl max-h-[80vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-medium text-white flex items-center">
            <DocumentArrowUpIcon className="w-5 h-5 mr-2" />
            Sample Data Templates & Validation
          </h3>
          <button
            onClick={() => setShowSampleDataModal(false)}
            className="text-gray-400 hover:text-white"
          >
            <XCircleIcon className="w-6 h-6" />
          </button>
        </div>
        
        <div className="space-y-6">
          {/* Sales History Template */}
          <div className="bg-gray-700 p-4 rounded-md">
            <h4 className="font-medium text-white mb-3">Sales History Template</h4>
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-600">
                    <th className="text-left py-2 px-3 text-gray-300">Date</th>
                    <th className="text-left py-2 px-3 text-gray-300">SKU</th>
                    <th className="text-left py-2 px-3 text-gray-300">Quantity</th>
                    <th className="text-left py-2 px-3 text-gray-300">Location</th>
                    <th className="text-left py-2 px-3 text-gray-300">Unit Price</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-600">
                    <td className="py-2 px-3 text-gray-400">2024-01-01</td>
                    <td className="py-2 px-3 text-gray-400">PROD-A-001</td>
                    <td className="py-2 px-3 text-gray-400">150</td>
                    <td className="py-2 px-3 text-gray-400">Main Warehouse</td>
                    <td className="py-2 px-3 text-gray-400">$25.00</td>
                  </tr>
                  <tr className="border-b border-gray-600">
                    <td className="py-2 px-3 text-gray-400">2024-01-02</td>
                    <td className="py-2 px-3 text-gray-400">PROD-B-002</td>
                    <td className="py-2 px-3 text-gray-400">75</td>
                    <td className="py-2 px-3 text-gray-400">Main Warehouse</td>
                    <td className="py-2 px-3 text-gray-400">$45.00</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="mt-3 flex items-center justify-between">
              <span className="text-xs text-gray-400">Required columns: Date, SKU, Quantity, Location</span>
              <button className="text-blue-400 hover:text-blue-300 text-sm font-medium">
                Download Template
              </button>
            </div>
          </div>

          {/* Validation Summary */}
          <div className="bg-gray-700 p-4 rounded-md">
            <h4 className="font-medium text-white mb-3">Data Validation Summary</h4>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-gray-300">Total Records</span>
                  <span className="text-white font-medium">1,247</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-300">Valid Records</span>
                  <span className="text-green-400 font-medium">1,240</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-300">Invalid Records</span>
                  <span className="text-red-400 font-medium">7</span>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-gray-300">Data Completeness</span>
                  <span className="text-green-400 font-medium">99.4%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-300">Date Range</span>
                  <span className="text-white font-medium">12 months</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-300">Unique SKUs</span>
                  <span className="text-white font-medium">45</span>
                </div>
              </div>
            </div>
          </div>

          {/* Common Issues */}
          <div className="bg-gray-700 p-4 rounded-md">
            <h4 className="font-medium text-white mb-3">Common Data Issues & Solutions</h4>
            <div className="space-y-2 text-sm">
              <div className="flex items-start space-x-2">
                <ExclamationTriangleIcon className="w-4 h-4 text-yellow-400 mt-0.5 flex-shrink-0" />
                <div>
                  <span className="text-yellow-400 font-medium">Missing SKU Codes:</span>
                  <span className="text-gray-300 ml-2">Ensure all products have consistent SKU identifiers</span>
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <ExclamationTriangleIcon className="w-4 h-4 text-yellow-400 mt-0.5 flex-shrink-0" />
                <div>
                  <span className="text-yellow-400 font-medium">Date Format:</span>
                  <span className="text-gray-300 ml-2">Use YYYY-MM-DD format for consistent date parsing</span>
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <ExclamationTriangleIcon className="w-4 h-4 text-yellow-400 mt-0.5 flex-shrink-0" />
                <div>
                  <span className="text-yellow-400 font-medium">Negative Quantities:</span>
                  <span className="text-gray-300 ml-2">Returns should be handled separately from sales data</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderOnboardingChecklist = () => (
    <div className="space-y-6">
      {/* Progress Overview */}
      <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
        <h3 className="text-lg font-medium text-white mb-4 flex items-center">
          <CheckCircleIcon className="w-5 h-5 mr-2" />
          Onboarding Progress
        </h3>
        
        <div className="grid grid-cols-4 gap-4 mb-6">
          <div className="text-center">
            <div className="text-2xl font-bold text-green-400">
              {onboardingSteps.filter(s => s.status === 'completed').length}
            </div>
            <div className="text-sm text-gray-400">Completed</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-yellow-400">
              {onboardingSteps.filter(s => s.status === 'in-progress').length}
            </div>
            <div className="text-sm text-gray-400">In Progress</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-400">
              {onboardingSteps.filter(s => s.status === 'pending').length}
            </div>
            <div className="text-sm text-gray-400">Pending</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-400">
              {Math.round((onboardingSteps.filter(s => s.status === 'completed').length / onboardingSteps.length) * 100)}%
            </div>
            <div className="text-sm text-gray-400">Overall</div>
          </div>
        </div>

        <div className="w-full bg-gray-700 rounded-full h-2">
          <div 
            className="bg-blue-500 h-2 rounded-full transition-all duration-500"
            style={{ 
              width: `${(onboardingSteps.filter(s => s.status === 'completed').length / onboardingSteps.length) * 100}%` 
            }}
          ></div>
        </div>
      </div>

      {/* Steps List */}
      <div className="space-y-4">
        {onboardingSteps.map((step) => (
          <div key={step.id} className="bg-gray-800 p-6 rounded-lg border border-gray-700">
            <div className="flex items-start space-x-4">
              {getStepStatusIcon(step.status)}
              
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h4 className="font-medium text-white">{step.title}</h4>
                    <p className="text-sm text-gray-400">{step.description}</p>
                  </div>
                  {getStepStatusBadge(step.status)}
                </div>
                
                <div className="grid grid-cols-3 gap-4 text-sm mb-3">
                  <div>
                    <span className="text-gray-400">Estimated Time: </span>
                    <span className="text-white">{step.estimatedTime}</span>
                  </div>
                  <div>
                    <span className="text-gray-400">Status: </span>
                    <span className="text-white capitalize">{step.status.replace('-', ' ')}</span>
                  </div>
                  <div>
                    <span className="text-gray-400">Help: </span>
                    <button 
                      onClick={() => {
                        setSelectedHelpTopic(helpTopics.find(t => t.id === step.id.replace('step-', '')) || helpTopics[0]);
                        setShowHelpModal(true);
                      }}
                      className="text-blue-400 hover:text-blue-300 text-sm font-medium"
                    >
                      View Help
                    </button>
                  </div>
                </div>
                
                <div className="bg-gray-700 p-3 rounded-md">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-300">{step.helpText}</span>
                    {step.action && (
                      <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors text-sm">
                        {step.action}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Sample Data Section */}
      <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
        <h3 className="text-lg font-medium text-white mb-4 flex items-center">
          <DocumentArrowUpIcon className="w-5 h-5 mr-2" />
          Sample Data & Templates
        </h3>
        
        <div className="grid grid-cols-2 gap-6">
          <div className="bg-gray-700 p-4 rounded-md">
            <h4 className="font-medium text-white mb-2">Demo Company Data</h4>
            <p className="text-sm text-gray-400 mb-3">Explore the system with 10 sample SKUs before importing your own data</p>
            <div className="space-y-2 text-sm text-gray-300">
              <div>• 10 sample products with realistic data</div>
              <div>• 12 months of historical sales</div>
              <div>• Configured lead times and policies</div>
              <div>• Sample exceptions and scenarios</div>
            </div>
          </div>
          
          <div className="bg-gray-700 p-4 rounded-md">
            <h4 className="font-medium text-white mb-2">Data Templates</h4>
            <p className="text-sm text-gray-400 mb-3">Download pre-formatted templates for easy data entry</p>
            <button
              onClick={() => setShowSampleDataModal(true)}
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors"
            >
              View Templates & Validation
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderHelpSystem = () => (
    <div className="space-y-6">
      {/* Help Categories */}
      <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
        <h3 className="text-lg font-medium text-white mb-4 flex items-center">
          <QuestionMarkCircleIcon className="w-5 h-5 mr-2" />
          Help Topics by Category
        </h3>
        
        <div className="grid grid-cols-2 gap-6">
          <div className="space-y-4">
            <h4 className="font-medium text-white text-sm uppercase tracking-wide">Getting Started</h4>
            <div className="space-y-2">
              {helpTopics.filter(t => t.difficulty === 'beginner').map((topic) => (
                <button
                  key={topic.id}
                  onClick={() => {
                    setSelectedHelpTopic(topic);
                    setShowHelpModal(true);
                  }}
                  className="w-full text-left p-3 bg-gray-700 rounded-md hover:bg-gray-600 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-white">{topic.title}</span>
                    <ArrowRightIcon className="w-4 h-4 text-gray-400" />
                  </div>
                  <p className="text-xs text-gray-400 mt-1">{topic.content.split('\n')[0]}</p>
                </button>
              ))}
            </div>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-medium text-white text-sm uppercase tracking-wide">Advanced Topics</h4>
            <div className="space-y-2">
              {helpTopics.filter(t => t.difficulty !== 'beginner').map((topic) => (
                <button
                  key={topic.id}
                  onClick={() => {
                    setSelectedHelpTopic(topic);
                    setShowHelpModal(true);
                  }}
                  className="w-full text-left p-3 bg-gray-700 rounded-md hover:bg-gray-600 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-white">{topic.title}</span>
                    <ArrowRightIcon className="w-4 h-4 text-gray-400" />
                  </div>
                  <p className="text-xs text-gray-400 mt-1">{topic.content.split('\n')[0]}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Quick Tips */}
      <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
        <h3 className="text-lg font-medium text-white mb-4 flex items-center">
          <LightBulbIcon className="w-5 h-5 mr-2" />
          Quick Tips & Best Practices
        </h3>
        
        <div className="grid grid-cols-2 gap-6">
          <div className="space-y-3">
            <div className="flex items-start space-x-2">
              <LightBulbIcon className="w-4 h-4 text-yellow-400 mt-0.5 flex-shrink-0" />
              <div>
                <span className="text-sm font-medium text-white">Start Small</span>
                <p className="text-xs text-gray-400">Begin with a few key products before expanding to your full catalog</p>
              </div>
            </div>
            <div className="flex items-start space-x-2">
              <LightBulbIcon className="w-4 h-4 text-yellow-400 mt-0.5 flex-shrink-0" />
              <div>
                <span className="text-sm font-medium text-white">Validate Data</span>
                <p className="text-xs text-gray-400">Always run data validation before proceeding with planning</p>
              </div>
            </div>
          </div>
          
          <div className="space-y-3">
            <div className="flex items-start space-x-2">
              <LightBulbIcon className="w-4 h-4 text-yellow-400 mt-0.5 flex-shrink-0" />
              <div>
                <span className="text-sm font-medium text-white">Monitor MAPE</span>
                <p className="text-xs text-gray-400">Keep forecast accuracy above 80% for reliable planning</p>
              </div>
            </div>
            <div className="flex items-start space-x-2">
              <LightBulbIcon className="w-4 h-4 text-yellow-400 mt-0.5 flex-shrink-0" />
              <div>
                <span className="text-sm font-medium text-white">Regular Reviews</span>
                <p className="text-xs text-gray-400">Review and adjust forecasts monthly for best results</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Contextual Help */}
      <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
        <h3 className="text-lg font-medium text-white mb-4 flex items-center">
          <InformationCircleIcon className="w-5 h-5 mr-2" />
          Contextual Help & Tooltips
        </h3>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between p-3 bg-gray-700 rounded-md">
            <div>
              <span className="text-sm font-medium text-white">Info Badges</span>
              <p className="text-xs text-gray-400">Look for info icons (ℹ️) throughout the interface for contextual help</p>
            </div>
            <InformationCircleIcon className="w-5 h-5 text-blue-400" />
          </div>
          
          <div className="flex items-center justify-between p-3 bg-gray-700 rounded-md">
            <div>
              <span className="text-sm font-medium text-white">Hover Tooltips</span>
              <p className="text-xs text-gray-400">Hover over buttons and fields for quick explanations</p>
            </div>
            <QuestionMarkCircleIcon className="w-5 h-5 text-blue-400" />
          </div>
          
          <div className="flex items-center justify-between p-3 bg-gray-700 rounded-md">
            <div>
              <span className="text-sm font-medium text-white">Learn More Links</span>
              <p className="text-xs text-gray-400">Click &quot;Learn more&quot; links for detailed explanations and examples</p>
            </div>
            <BookOpenIcon className="w-5 h-5 text-blue-400" />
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
          <h1 className="text-2xl font-bold text-white">Onboarding & Help System</h1>
          <p className="text-gray-400">Get started with the system and access contextual help</p>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
        <div className="flex space-x-1">
          <button
            onClick={() => setActiveTab('checklist')}
            className={`flex items-center px-4 py-2 text-sm font-medium rounded-md transition-colors ${
              activeTab === 'checklist'
                ? 'bg-gray-700 text-white'
                : 'text-gray-400 hover:text-white hover:bg-gray-700'
            }`}
          >
            <CheckCircleIcon className="w-4 h-4 mr-2" />
            Onboarding Checklist
          </button>
          <button
            onClick={() => setActiveTab('help')}
            className={`flex items-center px-4 py-2 text-sm font-medium rounded-md transition-colors ${
              activeTab === 'help'
                ? 'bg-gray-700 text-white'
                : 'text-gray-400 hover:text-white hover:bg-gray-700'
            }`}
          >
            <QuestionMarkCircleIcon className="w-4 h-4 mr-2" />
            Help System
          </button>
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === 'checklist' && renderOnboardingChecklist()}
      {activeTab === 'help' && renderHelpSystem()}

      {showHelpModal && <HelpModal />}
      {showSampleDataModal && <SampleDataModal />}
    </div>
  );
};

export default OnboardingSystem;
