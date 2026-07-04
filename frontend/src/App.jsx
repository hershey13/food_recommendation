import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeProvider';
import Layout from './components/layout/Layout';
import Showcase from './pages/Showcase';

/**
 * App main entry point.
 * Wraps the app in ThemeProvider and React Router, establishing the layout shell.
 * It maps the default index route to the Showcase page representing the Design System foundation.
 * Placeholder path routing configurations are structured to direct to the showcase.
 */
export default function App() {
  // Shared navigation state to sync Navbar and Footer tabs
  const [activeTab, setActiveTab] = useState('restaurants');

  return (
    <ThemeProvider>
      <Router>
        <Layout activeTab={activeTab} onTabChange={setActiveTab}>
          <Routes>
            {/* Render the Design System Showcase as the default root view */}
            <Route path="/" element={<Showcase />} />

            {/* Configured route placeholders referencing back to the main node */}
            <Route path="/restaurants" element={<Navigate to="/" replace />} />
            <Route path="/recommendations" element={<Navigate to="/" replace />} />
            <Route path="/about" element={<Navigate to="/" replace />} />

            {/* Catch-all redirect to standard layout root */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </Router>
    </ThemeProvider>
  );
}
