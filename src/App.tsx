import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import ErrorBoundary from './components/ErrorBoundary';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';
import MenuManagement from './pages/MenuManagement';
import CostTracking from './pages/CostTracking';

function App() {
  return (
    <ErrorBoundary>
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Navigate to="/analytics" replace />} />
            <Route path="analytics" element={<Analytics />} />
            <Route path="settings" element={<Settings />} />
            <Route path="menu" element={<MenuManagement />} />
            <Route path="costs" element={<CostTracking />} />
          </Route>
        </Routes>
      </Router>
    </ErrorBoundary>
  );
}

export default App;