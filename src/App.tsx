import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { MainLayout } from '@/layouts/MainLayout';
import { BreedingPage } from '@/modules/breeding/BreedingPage';
import { SemenPage } from '@/modules/semen/SemenPage';
import { BiobankingPage } from '@/modules/biobanking/BiobankingPage';

// Dashboard placeholder
const Dashboard = () => (
  <div className="space-y-6">
    <div className="border-b border-gray-200 pb-4">
      <h1 className="text-2xl font-bold text-gray-900">Analytics Dashboard</h1>
      <p className="text-gray-600">Performance metrics and insights</p>
    </div>
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="text-center py-12">
        <h3 className="text-lg font-medium text-gray-900">Dashboard Coming Soon</h3>
        <p className="mt-2 text-gray-500">Analytics and reporting features will be available after backend integration.</p>
      </div>
    </div>
  </div>
);

// Settings placeholder
const Settings = () => (
  <div className="space-y-6">
    <div className="border-b border-gray-200 pb-4">
      <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
      <p className="text-gray-600">Application configuration</p>
    </div>
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="text-center py-12">
        <h3 className="text-lg font-medium text-gray-900">Settings Panel</h3>
        <p className="mt-2 text-gray-500">Configuration options will be available after backend integration.</p>
      </div>
    </div>
  </div>
);

function App() {
  return (
    <Router>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Navigate to="/breeding" replace />} />
          <Route path="/breeding" element={<BreedingPage />} />
          <Route path="/semen" element={<SemenPage />} />
          <Route path="/biobanking" element={<BiobankingPage />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<Navigate to="/breeding" replace />} />
        </Routes>
      </MainLayout>
    </Router>
  );
}

export default App;
