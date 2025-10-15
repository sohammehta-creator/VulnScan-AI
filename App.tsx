import React, { useState } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Sidebar } from './components/Sidebar';
import { HomePage } from './pages/HomePage';
import { DashboardPage } from './pages/DashboardPage';
import { VisualizationPage } from './pages/VisualizationPage';
import { ReportPage } from './pages/ReportPage';
import { AboutPage } from './pages/AboutPage';
import { MenuIcon } from './components/icons/MenuIcon';
import { Chatbot } from './components/Chatbot';
import { mockScanResult } from './data/mockData';
import { AnimatePresence } from 'framer-motion';

const AppRoutes = () => {
    const location = useLocation();
    return (
        <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
                <Route path="/" element={<HomePage />} />
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/visualization" element={<VisualizationPage />} />
                <Route path="/report" element={<ReportPage />} />
                <Route path="/about" element={<AboutPage />} />
            </Routes>
        </AnimatePresence>
    )
}


const App: React.FC = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  return (
    <HashRouter>
      <div className="flex min-h-screen font-sans bg-brand-dark">
        <Sidebar isOpen={isSidebarOpen} setIsOpen={setSidebarOpen} />
        <div className="flex-1 lg:ml-64 flex flex-col">
            <header className="sticky top-0 bg-brand-surface/80 backdrop-blur-md z-20 p-4 border-b border-gray-800/50 lg:hidden">
                <button onClick={() => setSidebarOpen(true)} className="text-white">
                    <MenuIcon />
                </button>
            </header>
            <main className="flex-1">
                <AppRoutes />
            </main>
        </div>
        <Chatbot scanResult={mockScanResult} />
      </div>
    </HashRouter>
  );
};

export default App;