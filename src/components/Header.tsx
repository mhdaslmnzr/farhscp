import React, { useState, useRef, useEffect } from 'react';
import { MagnifyingGlassIcon, BellIcon, ExclamationTriangleIcon, CalendarIcon, ChevronDownIcon } from '@heroicons/react/24/outline';
import ExceptionManagement from './ExceptionManagement';

const Header: React.FC = () => {
  const [showExceptions, setShowExceptions] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showSearchSuggestions, setShowSearchSuggestions] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPeriod, setSelectedPeriod] = useState('month');
  const [selectedDate, setSelectedDate] = useState(new Date());
  const datePickerRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);

  // Close date picker when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (datePickerRef.current && !datePickerRef.current.contains(event.target as Node)) {
        setShowDatePicker(false);
      }
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSearchSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Mock search suggestions
  const searchSuggestions = [
    { type: 'Product', value: 'Product A', id: 'PROD-A-001' },
    { type: 'SKU', value: 'SKU-B-002', id: 'SKU-B-002' },
    { type: 'Supplier', value: 'ABC Supplies', id: 'SUPP-001' },
    { type: 'PO', value: 'PO-2024-001', id: 'PO-2024-001' }
  ];

  const filteredSuggestions = searchSuggestions.filter(item =>
    item.value.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <header className="bg-black border-b border-gray-800 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="relative" ref={searchRef}>
              <MagnifyingGlassIcon className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowSearchSuggestions(e.target.value.length > 0);
                }}
                onFocus={() => setShowSearchSuggestions(searchQuery.length > 0)}
                placeholder="Search products, SKUs, suppliers..."
                className="pl-10 pr-4 py-2 border border-gray-700 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent w-80 bg-gray-900 text-white placeholder-gray-400"
              />
              
              {/* Search Suggestions */}
              {showSearchSuggestions && filteredSuggestions.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-gray-900 border border-gray-700 rounded-md shadow-lg z-50 max-h-60 overflow-y-auto">
                  {filteredSuggestions.map((suggestion, index) => (
                    <div
                      key={index}
                      className="px-4 py-2 hover:bg-gray-700 cursor-pointer border-b border-gray-700 last:border-b-0"
                      onClick={() => {
                        setSearchQuery(suggestion.value);
                        setShowSearchSuggestions(false);
                      }}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-sm text-white">{suggestion.value}</div>
                          <div className="text-xs text-gray-400">{suggestion.id}</div>
                        </div>
                        <span className="text-xs px-2 py-1 bg-blue-900 text-blue-300 rounded-full">
                          {suggestion.type}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            
            <div className="flex items-center space-x-2" ref={datePickerRef}>
              <button 
                onClick={() => setSelectedPeriod('week')}
                className={`px-3 py-1 text-sm rounded-md transition-colors ${
                  selectedPeriod === 'week' 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white'
                }`}
              >
                Week
              </button>
              <button 
                onClick={() => setSelectedPeriod('month')}
                className={`px-3 py-1 text-sm rounded-md transition-colors ${
                  selectedPeriod === 'month' 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white'
                }`}
              >
                Month
              </button>
              
              {/* Date Picker Button */}
              <button
                onClick={() => setShowDatePicker(!showDatePicker)}
                className="px-3 py-1 text-sm bg-gray-800 text-gray-300 rounded-md hover:bg-gray-700 hover:text-white transition-colors flex items-center space-x-2"
              >
                <CalendarIcon className="w-4 h-4" />
                <span>{selectedDate.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</span>
                <ChevronDownIcon className="w-4 h-4" />
              </button>
              
              {/* Date Picker Dropdown */}
              {showDatePicker && (
                <div className="absolute top-full left-0 mt-2 bg-gray-900 border border-gray-700 rounded-md shadow-lg z-50 p-4 min-w-64">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-medium text-white">Select Date</h3>
                    <button
                      onClick={() => setShowDatePicker(false)}
                      className="text-gray-400 hover:text-white"
                    >
                      ×
                    </button>
                  </div>
                  
                  <div className="space-y-3">
                    <div>
                      <label className="block text-sm text-gray-300 mb-2">Month</label>
                      <select 
                        value={selectedDate.getMonth()}
                        onChange={(e) => setSelectedDate(new Date(selectedDate.getFullYear(), parseInt(e.target.value), selectedDate.getDate()))}
                        className="w-full border border-gray-600 rounded-md px-3 py-2 bg-gray-700 text-white text-sm"
                      >
                        {Array.from({ length: 12 }, (_, i) => (
                          <option key={i} value={i}>
                            {new Date(2024, i).toLocaleDateString('en-US', { month: 'long' })}
                          </option>
                        ))}
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-sm text-gray-300 mb-2">Year</label>
                      <select 
                        value={selectedDate.getFullYear()}
                        onChange={(e) => setSelectedDate(new Date(parseInt(e.target.value), selectedDate.getMonth(), selectedDate.getDate()))}
                        className="w-full border border-gray-600 rounded-md px-3 py-2 bg-gray-700 text-white text-sm"
                      >
                        {Array.from({ length: 5 }, (_, i) => (
                          <option key={i} value={2022 + i}>
                            {2022 + i}
                          </option>
                        ))}
                      </select>
                    </div>
                    
                    <div className="pt-2 border-t border-gray-700">
                      <button
                        onClick={() => setShowDatePicker(false)}
                        className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors text-sm"
                      >
                        Apply
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => setShowExceptions(true)}
              className="relative px-3 py-2 text-sm bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors flex items-center space-x-2"
            >
              <ExclamationTriangleIcon className="w-4 h-4" />
              <span>Exceptions</span>
              <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full ml-1">
                {3}
              </span>
            </button>
            
            <button className="relative p-2 text-gray-400 hover:text-white transition-colors">
              <BellIcon className="w-6 h-6" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-medium">
                JD
              </div>
              <span className="text-sm font-medium text-white">John Doe</span>
            </div>
          </div>
        </div>
      </header>

      {/* Exception Management Modal */}
      {showExceptions && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50">
          <div className="absolute inset-0 overflow-y-auto">
            <div className="min-h-screen">
              <div className="relative">
                <button
                  onClick={() => setShowExceptions(false)}
                  className="absolute top-4 right-4 z-10 text-gray-400 hover:text-white text-2xl font-bold"
                >
                  ×
                </button>
                <ExceptionManagement />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
