import { useState } from 'react';
import { useTheme } from './context/ThemeContext';
import { useNotification } from './context/NotificationContext';
import Dashboard from './components/Dashboard';
import UploadOCR from './components/UploadOCR';
import GraveMap from './components/GraveMapEnhanced';
import SearchRecords from './components/SearchRecordsEnhanced';
import Analytics from './components/Analytics';
import BurialsCalendar from './components/BurialsCalendar';
import WorkOrders from './components/WorkOrders';
import ToastNotification from './components/ToastNotification';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const { isDark, toggleTheme } = useTheme();
  const { showNotification } = useNotification();

  const tabs = [
    { id: 'dashboard', name: 'Dashboard', icon: '📊' },
    { id: 'burials', name: 'Burials', icon: '⚰️' },
    { id: 'workorders', name: 'Work Orders', icon: '🔧' },
    { id: 'analytics', name: 'Analytics', icon: '📈' },
    { id: 'upload', name: 'Upload & OCR', icon: '📄' },
    { id: 'map', name: 'Plot Mapping', icon: '🗺️' },
    { id: 'search', name: 'Search Records', icon: '🔍' },
  ];

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    // Removed annoying tab switch notifications
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-300">
      <ToastNotification />
      
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-md border-b border-gray-200 dark:border-gray-700 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                AgentKit Cemetery Manager
              </h1>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                Digitize burial records and manage grave plots with ease
              </p>
            </div>
            <div className="flex items-center space-x-4">
              {/* Dark Mode Toggle */}
              <button
                onClick={toggleTheme}
                className="p-3 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors shadow-sm"
                title="Toggle dark mode"
              >
                <span className="text-2xl">
                  {isDark ? '☀️' : '🌙'}
                </span>
              </button>
              
              <div className="hidden md:flex items-center space-x-4">
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Demo Version</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">UI Prototype</p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
                  A
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700 sticky top-0 z-10 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-4 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleTabChange(tab.id)}
                className={`
                  flex items-center space-x-2 py-4 px-3 border-b-2 font-medium text-sm transition-colors whitespace-nowrap
                  ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                      : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600'
                  }
                `}
              >
                <span className="text-xl">{tab.icon}</span>
                <span>{tab.name}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="animate-fadeIn">
          {activeTab === 'dashboard' && <Dashboard />}
          {activeTab === 'burials' && <BurialsCalendar />}
          {activeTab === 'workorders' && <WorkOrders />}
          {activeTab === 'analytics' && <Analytics />}
          {activeTab === 'upload' && <UploadOCR />}
          {activeTab === 'map' && <GraveMap />}
          {activeTab === 'search' && <SearchRecords />}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 mt-12 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              © 2025 AgentKit Cemetery Manager - MVP Prototype
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                Documentation
              </a>
              <a href="#" className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                Support
              </a>
              <a href="#" className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                About
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
