import React from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import InsightsDrawer from './InsightsDrawer';

interface AppShellProps {
  children: React.ReactNode;
}

const AppShell: React.FC<AppShellProps> = ({ children }) => {
  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 overflow-hidden">
          {children}
        </main>
      </div>
      <InsightsDrawer />
    </div>
  );
};

export default AppShell;
