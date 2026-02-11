
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout.tsx';
import Dashboard from './views/Dashboard.tsx';
import ReservesList from './views/ReservesList.tsx';
import LotSettings from './views/LotSettings.tsx';
import ExportView from './views/ExportView.tsx';
import { AppData, Reserve, Lot } from './types.ts';
import { loadData, saveData } from './services/storage.ts';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [data, setData] = useState<AppData>(loadData());

  useEffect(() => {
    saveData(data);
  }, [data]);

  const updateReserves = (reserves: Reserve[]) => {
    setData(prev => ({ ...prev, reserves }));
  };

  const updateLots = (lots: Lot[]) => {
    setData(prev => ({ ...prev, lots }));
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard data={data} />;
      case 'reserves':
        return <ReservesList data={data} updateReserves={updateReserves} />;
      case 'lots':
        return <LotSettings data={data} updateLots={updateLots} />;
      case 'export':
        return <ExportView data={data} />;
      default:
        return <Dashboard data={data} />;
    }
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {renderContent()}
    </Layout>
  );
};

export default App;
