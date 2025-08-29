'use client';

import React, { useState } from 'react';
import AppShell from '../components/AppShell';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import InsightsDrawer from '../components/InsightsDrawer';
import HomeDashboard from '../components/workspaces/HomeDashboard';
import ForecastWorkspace from '../components/workspaces/ForecastWorkspace';
import InventoryWorkspace from '../components/workspaces/InventoryWorkspace';
import OrdersWorkspace from '../components/workspaces/OrdersWorkspace';
import SettingsWorkspace from '../components/workspaces/SettingsWorkspace';

export default function Home() {
  const [activeTab, setActiveTab] = useState('home');

  const renderWorkspace = () => {
    switch (activeTab) {
      case 'home':
        return <HomeDashboard />;
      case 'forecast':
        return <ForecastWorkspace />;
      case 'inventory':
        return <InventoryWorkspace />;
      case 'orders':
        return <OrdersWorkspace />;
      case 'settings':
        return <SettingsWorkspace />;
      default:
        return <HomeDashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-black">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 overflow-hidden bg-gray-900">
          {renderWorkspace()}
        </main>
      </div>
      <InsightsDrawer />
    </div>
  );
}
