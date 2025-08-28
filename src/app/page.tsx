'use client';

import { useState } from 'react';
import { 
  HomeIcon, 
  ChartBarIcon, 
  CubeIcon, 
  TruckIcon, 
  Cog6ToothIcon,
  MagnifyingGlassIcon,
  BellIcon,
  UserCircleIcon
} from '@heroicons/react/24/outline';

// Mock Data Types
interface Product {
  id: string;
  sku: string;
  name: string;
  category: string;
  abcClass: 'A' | 'B' | 'C';
}

interface Location {
  id: string;
  name: string;
  type: string;
}

interface Forecast {
  id: string;
  productId: string;
  locationId: string;
  period: string;
  baselineQty: number;
  adjustedQty: number;
  confidence: number;
  mape: number;
  bias: number;
}

interface InventoryPolicy {
  id: string;
  productId: string;
  locationId: string;
  safetyStock: number;
  reorderPoint: number;
  serviceLevel: number;
  onHand: number;
  daysOfCover: number;
  exceptionStatus: string;
}

interface PurchaseOrder {
  id: string;
  poNumber: string;
  supplierId: string;
  status: 'Draft' | 'Placed' | 'In Transit' | 'Delayed';
  itemsCount: number;
  quantity: number;
  eta: string;
  risk: 'Low' | 'Medium' | 'High';
}

interface Supplier {
  id: string;
  name: string;
  reliabilityScore: number;
  otifTrend: 'up' | 'down' | 'stable';
}

// Mock Data
const mockProducts: Product[] = [
  { id: '1', sku: 'SKU001', name: 'Laptop Pro', category: 'Electronics', abcClass: 'A' },
  { id: '2', sku: 'SKU002', name: 'Wireless Mouse', category: 'Electronics', abcClass: 'B' },
  { id: '3', sku: 'SKU003', name: 'USB Cable', category: 'Electronics', abcClass: 'C' },
  { id: '4', sku: 'SKU004', name: 'Monitor 24"', category: 'Electronics', abcClass: 'A' },
  { id: '5', sku: 'SKU005', name: 'Keyboard', category: 'Electronics', abcClass: 'B' },
];

const mockLocations: Location[] = [
  { id: '1', name: 'Main Warehouse', type: 'Warehouse' },
  { id: '2', name: 'East DC', type: 'Distribution Center' },
  { id: '3', name: 'West DC', type: 'Distribution Center' },
];

const mockSuppliers: Supplier[] = [
  { id: '1', name: 'TechCorp Inc', reliabilityScore: 95, otifTrend: 'up' },
  { id: '2', name: 'Global Supply', reliabilityScore: 87, otifTrend: 'down' },
  { id: '3', name: 'FastParts Ltd', reliabilityScore: 92, otifTrend: 'stable' },
];

const mockForecasts: Forecast[] = [
  { id: '1', productId: '1', locationId: '1', period: 'Jan 2024', baselineQty: 100, adjustedQty: 110, confidence: 85, mape: 12, bias: 5 },
  { id: '2', productId: '2', locationId: '1', period: 'Jan 2024', baselineQty: 200, adjustedQty: 180, confidence: 78, mape: 15, bias: -8 },
  { id: '3', productId: '3', locationId: '1', period: 'Jan 2024', baselineQty: 500, adjustedQty: 520, confidence: 92, mape: 8, bias: 3 },
  { id: '4', productId: '4', locationId: '1', period: 'Jan 2024', baselineQty: 50, adjustedQty: 55, confidence: 88, mape: 10, bias: 6 },
  { id: '5', productId: '5', locationId: '1', period: 'Jan 2024', baselineQty: 150, adjustedQty: 140, confidence: 82, mape: 14, bias: -4 },
];

const mockInventoryPolicies: InventoryPolicy[] = [
  { id: '1', productId: '1', locationId: '1', safetyStock: 20, reorderPoint: 30, serviceLevel: 95, onHand: 25, daysOfCover: 8, exceptionStatus: 'Low Stock' },
  { id: '2', productId: '2', locationId: '1', safetyStock: 40, reorderPoint: 60, serviceLevel: 90, onHand: 35, daysOfCover: 12, exceptionStatus: 'Normal' },
  { id: '3', productId: '3', locationId: '1', safetyStock: 100, reorderPoint: 150, serviceLevel: 85, onHand: 120, daysOfCover: 15, exceptionStatus: 'Overstock' },
  { id: '4', productId: '4', locationId: '1', safetyStock: 10, reorderPoint: 15, serviceLevel: 95, onHand: 8, daysOfCover: 6, exceptionStatus: 'Critical Low' },
  { id: '5', productId: '5', locationId: '1', safetyStock: 30, reorderPoint: 45, serviceLevel: 90, onHand: 28, daysOfCover: 10, exceptionStatus: 'Low Stock' },
];

const mockPurchaseOrders: PurchaseOrder[] = [
  { id: '1', poNumber: 'PO-001', supplierId: '1', status: 'Placed', itemsCount: 3, quantity: 150, eta: '2024-01-15', risk: 'Low' },
  { id: '2', poNumber: 'PO-002', supplierId: '2', status: 'In Transit', itemsCount: 2, quantity: 100, eta: '2024-01-20', risk: 'Medium' },
  { id: '3', poNumber: 'PO-003', supplierId: '3', status: 'Delayed', itemsCount: 1, quantity: 50, eta: '2024-01-25', risk: 'High' },
  { id: '4', poNumber: 'PO-004', supplierId: '1', status: 'Draft', itemsCount: 4, quantity: 200, eta: '2024-02-01', risk: 'Low' },
];

// Navigation Items
const navigationItems = [
  { id: 'home', name: 'Home', icon: HomeIcon },
  { id: 'forecast', name: 'Forecast', icon: ChartBarIcon },
  { id: 'inventory', name: 'Inventory', icon: CubeIcon },
  { id: 'orders', name: 'Orders', icon: TruckIcon },
  { id: 'settings', name: 'Settings', icon: Cog6ToothIcon },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState('home');
  const [selectedRow, setSelectedRow] = useState<string | null>(null);

  const getProductName = (productId: string) => mockProducts.find(p => p.id === productId)?.name || '';
  const getLocationName = (locationId: string) => mockLocations.find(l => l.id === locationId)?.name || '';
  const getSupplierName = (supplierId: string) => mockSuppliers.find(s => s.id === supplierId)?.name || '';

  const renderHomeDashboard = () => (
    <div className="space-y-6">
      {/* KPI Strip */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="glass-dark p-6 rounded-xl border border-gray-700/50 card-shadow-lg">
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm text-gray-300 font-medium">Service Level</div>
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
          </div>
          <div className="text-3xl font-bold text-green-400 mb-1">95.2%</div>
          <div className="text-sm text-green-300 flex items-center">
            <span className="mr-1">↑</span> 2.1% from last month
          </div>
        </div>
        
        <div className="glass-dark p-6 rounded-xl border border-gray-700/50 card-shadow-lg">
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm text-gray-300 font-medium">Stockouts</div>
            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
          </div>
          <div className="text-3xl font-bold text-red-400 mb-1">3</div>
          <div className="text-sm text-red-300 flex items-center">
            <span className="mr-1">↓</span> 1 from last week
          </div>
        </div>
        
        <div className="glass-dark p-6 rounded-xl border border-gray-700/50 card-shadow-lg">
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm text-gray-300 font-medium">Forecast Accuracy</div>
            <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
          </div>
          <div className="text-3xl font-bold text-blue-400 mb-1">87.3%</div>
          <div className="text-sm text-blue-300 flex items-center">
            <span className="mr-1">↑</span> 1.5% from last month
          </div>
        </div>
        
        <div className="glass-dark p-6 rounded-xl border border-gray-700/50 card-shadow-lg">
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm text-gray-300 font-medium">Days of Cover</div>
            <div className="w-3 h-3 bg-purple-500 rounded-full animate-pulse"></div>
          </div>
          <div className="text-3xl font-bold text-purple-400 mb-1">12.4</div>
          <div className="text-sm text-purple-300 flex items-center">
            <span className="mr-1">↓</span> 0.8 from last month
          </div>
        </div>
        
        <div className="glass-dark p-6 rounded-xl border border-gray-700/50 card-shadow-lg">
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm text-gray-300 font-medium">Cash in Stock</div>
            <div className="w-3 h-3 bg-orange-500 rounded-full animate-pulse"></div>
          </div>
          <div className="text-3xl font-bold text-orange-400 mb-1">$45.2K</div>
          <div className="text-sm text-orange-300 flex items-center">
            <span className="mr-1">↑</span> $2.1K from last month
          </div>
        </div>
      </div>

      {/* Planning Cadence Banner */}
      <div className="glass-dark p-6 rounded-xl border border-gray-700/50">
        <h3 className="text-lg font-semibold text-white mb-4">Planning Cadence Status</h3>
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center space-x-3 p-3 bg-green-900/30 rounded-lg border border-green-500/30">
            <div className="w-4 h-4 bg-green-500 rounded-full animate-pulse-slow"></div>
            <span className="text-sm font-medium text-green-300">Data Ready</span>
            <span className="text-xs text-green-400">✓ Complete</span>
          </div>
          <div className="flex items-center space-x-3 p-3 bg-yellow-900/30 rounded-lg border border-yellow-500/30">
            <div className="w-4 h-4 bg-yellow-500 rounded-full animate-pulse-slow"></div>
            <span className="text-sm font-medium text-yellow-300">Forecast Approved</span>
            <span className="text-xs text-yellow-400">Pending</span>
          </div>
          <div className="flex items-center space-x-3 p-3 bg-red-900/30 rounded-lg border border-red-500/30">
            <div className="w-4 h-4 bg-red-500 rounded-full animate-pulse-slow"></div>
            <span className="text-sm font-medium text-red-300">Supply Committed</span>
            <span className="text-xs text-red-400">Blocked</span>
          </div>
        </div>
      </div>

      {/* Exception Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-dark p-6 rounded-xl border border-red-500/30 bg-gradient-to-br from-red-900/20 to-red-800/10">
          <div className="flex items-center justify-between mb-4">
            <div className="text-lg font-semibold text-red-300">Stockout Risk</div>
            <div className="w-4 h-4 bg-red-500 rounded-full animate-bounce-slow"></div>
          </div>
          <div className="text-3xl font-bold text-red-400 mb-2">5 items</div>
          <div className="text-sm text-red-300 mb-4">Est. impact: $12.5K</div>
          <button className="w-full px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-sm font-medium rounded-lg transition-colors duration-200">
            Review Items
          </button>
        </div>
        
        <div className="glass-dark p-6 rounded-xl border border-yellow-500/30 bg-gradient-to-br from-yellow-900/20 to-yellow-800/10">
          <div className="flex items-center justify-between mb-4">
            <div className="text-lg font-semibold text-yellow-300">Overstock Risk</div>
            <div className="w-4 h-4 bg-yellow-500 rounded-full animate-bounce-slow"></div>
          </div>
          <div className="text-3xl font-bold text-yellow-400 mb-2">3 items</div>
          <div className="text-sm text-yellow-300 mb-4">Est. impact: $8.2K</div>
          <button className="w-full px-4 py-2 bg-yellow-600 hover:bg-yellow-700 text-white text-sm font-medium rounded-lg transition-colors duration-200">
            Review Items
          </button>
        </div>
        
        <div className="glass-dark p-6 rounded-xl border border-orange-500/30 bg-gradient-to-br from-orange-900/20 to-orange-800/10">
          <div className="flex items-center justify-between mb-4">
            <div className="text-lg font-semibold text-orange-300">Late Supplier</div>
            <div className="w-4 h-4 bg-orange-500 rounded-full animate-bounce-slow"></div>
          </div>
          <div className="text-3xl font-bold text-orange-400 mb-2">2 orders</div>
          <div className="text-sm text-orange-300 mb-4">Est. impact: $5.8K</div>
          <button className="w-full px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white text-sm font-medium rounded-lg transition-colors duration-200">
            Review Orders
          </button>
        </div>
      </div>

      {/* This Month Panel */}
      <div className="glass-dark p-6 rounded-xl border border-gray-700/50">
        <h3 className="text-lg font-semibold text-white mb-4">This Month Timeline</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-4 bg-blue-900/30 rounded-lg border border-blue-500/30">
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              <span className="text-sm font-medium text-blue-300">Approve Forecast</span>
            </div>
            <div className="text-right">
              <div className="text-xs text-blue-400">Due: Jan 15</div>
              <div className="text-xs text-blue-300">Owner: John D.</div>
            </div>
          </div>
          <div className="flex items-center justify-between p-4 bg-green-900/30 rounded-lg border border-green-500/30">
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-sm font-medium text-green-300">Commit Supply</span>
            </div>
            <div className="text-right">
              <div className="text-xs text-green-400">Due: Jan 20</div>
              <div className="text-xs text-green-300">Owner: Sarah M.</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderForecastWorkspace = () => (
    <div className="space-y-6">
      {/* Filters */}
      <div className="glass-dark p-4 rounded-xl border border-gray-700/50">
        <div className="flex flex-wrap gap-3">
          <span className="px-4 py-2 bg-blue-900/50 text-blue-300 text-sm rounded-lg border border-blue-500/30">Category: All</span>
          <span className="px-4 py-2 bg-blue-900/50 text-blue-300 text-sm rounded-lg border border-blue-500/30">Location: All</span>
          <span className="px-4 py-2 bg-blue-900/50 text-blue-300 text-sm rounded-lg border border-blue-500/30">ABC: All</span>
          <span className="px-4 py-2 bg-red-900/50 text-red-300 text-sm rounded-lg border border-red-500/30">High MAPE</span>
          <span className="px-4 py-2 bg-yellow-900/50 text-yellow-300 text-sm rounded-lg border border-yellow-500/30">Promotion</span>
        </div>
      </div>

      {/* Forecast Grid */}
      <div className="glass-dark rounded-xl border border-gray-700/50 overflow-hidden card-shadow-lg">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-700">
            <thead className="bg-gray-800/50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">Item</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">Location</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">History</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">Baseline</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">Adjusted</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">Error</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">Notes</th>
              </tr>
            </thead>
            <tbody className="bg-gray-900/30 divide-y divide-gray-700">
              {mockForecasts.map((forecast) => (
                <tr 
                  key={forecast.id} 
                  className="hover:bg-gray-800/50 cursor-pointer transition-colors duration-200"
                  onClick={() => setSelectedRow(forecast.id)}
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-900/50 text-blue-300 border border-blue-500/30 mr-3">
                        {mockProducts.find(p => p.id === forecast.productId)?.abcClass}
                      </span>
                      <span className="text-gray-200">{getProductName(forecast.productId)}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                    {getLocationName(forecast.locationId)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="w-24 h-10 bg-gray-700 rounded-lg flex items-center justify-center text-xs text-gray-400 border border-gray-600">
                      📊 Chart
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-200">
                    {forecast.baselineQty}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <input 
                      type="number" 
                      value={forecast.adjustedQty}
                      className="w-24 px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg text-sm text-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      readOnly
                    />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm space-y-1">
                      <div className="text-red-400">MAPE: {forecast.mape}%</div>
                      <div className="text-blue-400">Bias: {forecast.bias}%</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-900/50 text-green-300 border border-green-500/30">
                      {forecast.confidence}% conf
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Action Bar */}
      <div className="flex justify-end space-x-4">
        <button className="px-6 py-3 bg-gray-700 hover:bg-gray-600 text-gray-200 rounded-lg transition-colors duration-200 font-medium">
          Copy Last Period
        </button>
        <button className="px-6 py-3 bg-gray-700 hover:bg-gray-600 text-gray-200 rounded-lg transition-colors duration-200 font-medium">
          Distribute Evenly
        </button>
        <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors duration-200 font-medium">
          Approve Forecast
        </button>
      </div>
    </div>
  );

  const renderInventoryWorkspace = () => (
    <div className="space-y-6">
      {/* Filters */}
      <div className="glass-dark p-4 rounded-xl border border-gray-700/50">
        <div className="flex flex-wrap gap-3">
          <span className="px-4 py-2 bg-blue-900/50 text-blue-300 text-sm rounded-lg border border-blue-500/30">Exceptions</span>
          <span className="px-4 py-2 bg-blue-900/50 text-blue-300 text-sm rounded-lg border border-blue-500/30">ABC: All</span>
          <span className="px-4 py-2 bg-blue-900/50 text-blue-300 text-sm rounded-lg border border-blue-500/30">Supplier: All</span>
          <span className="px-4 py-2 bg-blue-900/50 text-blue-300 text-sm rounded-lg border border-blue-500/30">Location: All</span>
          <button className="px-4 py-2 bg-green-900/50 text-green-300 text-sm rounded-lg border border-green-500/30 hover:bg-green-800/50 transition-colors duration-200">
            Show A Items First
          </button>
        </div>
      </div>

      {/* Inventory Grid */}
      <div className="glass-dark rounded-xl border border-gray-700/50 overflow-hidden card-shadow-lg">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-700">
            <thead className="bg-gray-800/50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">Item</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">Location</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">On-Hand</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">Days of Cover</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">Safety Stock</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">ROP</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">Next Order</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="bg-gray-900/30 divide-y divide-gray-700">
              {mockInventoryPolicies.map((policy) => (
                <tr 
                  key={policy.id} 
                  className="hover:bg-gray-800/50 cursor-pointer transition-colors duration-200"
                  onClick={() => setSelectedRow(policy.id)}
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-900/50 text-blue-300 border border-blue-500/30 mr-3">
                        {mockProducts.find(p => p.id === policy.productId)?.abcClass}
                      </span>
                      <span className="text-gray-200">{getProductName(policy.productId)}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                    {getLocationName(policy.locationId)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-200">
                    {policy.onHand}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="w-28 bg-gray-700 rounded-full h-3">
                      <div 
                        className="bg-gradient-to-r from-blue-500 to-blue-400 h-3 rounded-full transition-all duration-300" 
                        style={{ width: `${Math.min((policy.daysOfCover / 20) * 100, 100)}%` }}
                      ></div>
                    </div>
                    <div className="text-xs text-gray-400 mt-1">{policy.daysOfCover} days</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-200">
                    {policy.safetyStock}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-200">
                    {policy.reorderPoint}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">
                    {policy.onHand < policy.reorderPoint ? 'ASAP' : 'Normal'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                      policy.exceptionStatus === 'Critical Low' ? 'bg-red-900/50 text-red-300 border border-red-500/30' :
                      policy.exceptionStatus === 'Low Stock' ? 'bg-yellow-900/50 text-yellow-300 border border-yellow-500/30' :
                      policy.exceptionStatus === 'Overstock' ? 'bg-blue-900/50 text-blue-300 border border-blue-500/30' :
                      'bg-green-900/50 text-green-300 border border-green-500/30'
                    }`}>
                      {policy.exceptionStatus}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Action Bar */}
      <div className="flex justify-end space-x-4">
        <button className="px-6 py-3 bg-gray-700 hover:bg-gray-600 text-gray-200 rounded-lg transition-colors duration-200 font-medium">
          Adjust Service Level
        </button>
        <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors duration-200 font-medium">
          Create PO
        </button>
        <button className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors duration-200 font-medium">
          Commit Supply
        </button>
      </div>
    </div>
  );

  const renderOrdersWorkspace = () => (
    <div className="space-y-6">
      {/* Orders Table */}
      <div className="glass-dark rounded-xl border border-gray-700/50 overflow-hidden card-shadow-lg">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-700">
            <thead className="bg-gray-800/50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">PO ID</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">Supplier</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">Items</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">Qty</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">ETA</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">Risk</th>
              </tr>
            </thead>
            <tbody className="bg-gray-900/30 divide-y divide-gray-700">
              {mockPurchaseOrders.map((order) => (
                <tr 
                  key={order.id} 
                  className="hover:bg-gray-800/50 cursor-pointer transition-colors duration-200"
                  onClick={() => setSelectedRow(order.id)}
                >
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-200">
                    {order.poNumber}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <span className="text-sm text-gray-200">{getSupplierName(order.supplierId)}</span>
                      <span className="ml-2 inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-900/50 text-blue-300 border border-blue-500/30">
                        {mockSuppliers.find(s => s.id === order.supplierId)?.otifTrend === 'up' ? '↑' : 
                         mockSuppliers.find(s => s.id === order.supplierId)?.otifTrend === 'down' ? '↓' : '→'}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-200">
                    {order.itemsCount}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-200">
                    {order.quantity}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                      order.status === 'Draft' ? 'bg-gray-900/50 text-gray-300 border border-gray-500/30' :
                      order.status === 'Placed' ? 'bg-blue-900/50 text-blue-300 border border-blue-500/30' :
                      order.status === 'In Transit' ? 'bg-yellow-900/50 text-yellow-300 border border-yellow-500/30' :
                      'bg-red-900/50 text-red-300 border border-red-500/30'
                    }`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-200">
                    {order.eta}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                      order.risk === 'Low' ? 'bg-green-900/50 text-green-300 border border-green-500/30' :
                      order.risk === 'Medium' ? 'bg-yellow-900/50 text-yellow-300 border border-yellow-500/30' :
                      'bg-red-900/50 text-red-300 border border-red-500/30'
                    }`}>
                      {order.risk}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Action Bar */}
      <div className="flex justify-end space-x-4">
        <button className="px-6 py-3 bg-gray-700 hover:bg-gray-600 text-gray-200 rounded-lg transition-colors duration-200 font-medium">
          Expedite
        </button>
        <button className="px-6 py-3 bg-gray-700 hover:bg-gray-600 text-gray-200 rounded-lg transition-colors duration-200 font-medium">
          Split
        </button>
        <button className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors duration-200 font-medium">
          Cancel
        </button>
      </div>
    </div>
  );

  const renderSettingsWorkspace = () => (
    <div className="space-y-6">
      <div className="glass-dark p-8 rounded-xl border border-gray-700/50">
        <h3 className="text-xl font-semibold text-white mb-6">User Preferences</h3>
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-3">Default Service Level</label>
            <select className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
              <option>90%</option>
              <option>95%</option>
              <option>98%</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-3">Default Period</label>
            <select className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
              <option>Week</option>
              <option>Month</option>
            </select>
          </div>
        </div>
      </div>

      <div className="glass-dark p-8 rounded-xl border border-gray-700/50">
        <h3 className="text-xl font-semibold text-white mb-6">Data Management</h3>
        <div className="space-y-4">
          <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors duration-200 font-medium">
            Import Data
          </button>
          <button className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors duration-200 font-medium">
            Export Data
          </button>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return renderHomeDashboard();
      case 'forecast':
        return renderForecastWorkspace();
      case 'inventory':
        return renderInventoryWorkspace();
      case 'orders':
        return renderOrdersWorkspace();
      case 'settings':
        return renderSettingsWorkspace();
      default:
        return renderHomeDashboard();
    }
  };

  return (
    <div className="flex h-screen bg-gray-900 text-gray-100">
      {/* Left Sidebar */}
      <div className="w-64 bg-gray-800 border-r border-gray-700">
        <div className="p-6">
          <h1 className="text-2xl font-bold text-white mb-8">Supply Chain</h1>
          <nav className="space-y-2">
            {navigationItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 ${
                  activeTab === item.id
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                }`}
              >
                <item.icon className="mr-3 h-5 w-5" />
                {item.name}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-gray-800 border-b border-gray-700 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search Product, SKU, Supplier, PO ID..."
                  className="w-96 pl-10 pr-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-gray-200 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <select className="px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                <option>Month</option>
                <option>Week</option>
              </select>
              <button className="p-2 text-gray-400 hover:text-gray-200 hover:bg-gray-700 rounded-lg transition-colors duration-200">
                <BellIcon className="h-6 w-6" />
              </button>
              <button className="p-2 text-gray-400 hover:text-gray-200 hover:bg-gray-700 rounded-lg transition-colors duration-200">
                <UserCircleIcon className="h-6 w-6" />
              </button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-6 overflow-auto">
          {renderContent()}
        </main>
      </div>

      {/* Right Insights Drawer */}
      {selectedRow && (
        <div className="w-80 bg-gray-800 border-l border-gray-700 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-white">Details</h3>
            <button 
              onClick={() => setSelectedRow(null)}
              className="text-gray-400 hover:text-gray-200 hover:bg-gray-700 p-2 rounded-lg transition-colors duration-200"
            >
              ✕
            </button>
          </div>
          <div className="space-y-6">
            <div className="glass-dark p-4 rounded-lg">
              <h4 className="text-sm font-medium text-gray-300 mb-2">Summary</h4>
              <p className="text-sm text-gray-400">Selected item details will appear here.</p>
            </div>
            <div className="glass-dark p-4 rounded-lg">
              <h4 className="text-sm font-medium text-gray-300 mb-2">History</h4>
              <p className="text-sm text-gray-400">Last 5 changes will be shown here.</p>
            </div>
            <div className="glass-dark p-4 rounded-lg">
              <h4 className="text-sm font-medium text-gray-300 mb-2">Notes</h4>
              <p className="text-sm text-gray-400">Add notes and comments here.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
