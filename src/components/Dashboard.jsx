import { useState } from 'react';
import { mockBurialRecords, mockUpcomingBurials } from '../data/mockData';
import { useFavorites } from '../context/FavoritesContext';

const Dashboard = () => {
  const { favorites, recentlyViewed } = useFavorites();
  const totalRecords = mockBurialRecords.length;
  const currentYear = new Date().getFullYear();
  
  // Calculate some statistics
  const recentDeaths = mockBurialRecords.filter(
    record => new Date(record.dateOfDeath).getFullYear() >= currentYear - 5
  ).length;

  const oldestRecord = mockBurialRecords.reduce((oldest, record) => {
    return new Date(record.dateOfBirth) < new Date(oldest.dateOfBirth) ? record : oldest;
  });

  const newestRecord = mockBurialRecords.reduce((newest, record) => {
    return new Date(record.dateOfDeath) > new Date(newest.dateOfDeath) ? record : newest;
  });

  const averageAge = Math.round(
    mockBurialRecords.reduce((sum, record) => {
      const birth = new Date(record.dateOfBirth).getFullYear();
      const death = new Date(record.dateOfDeath).getFullYear();
      return sum + (death - birth);
    }, 0) / mockBurialRecords.length
  );

  const recentActivities = [
    { id: 1, action: 'New record added', name: 'Linda Moore', time: '2 hours ago', type: 'add' },
    { id: 2, action: 'Plot marker updated', name: 'Section C-315', time: '5 hours ago', type: 'update' },
    { id: 3, action: 'Record searched', name: 'John Smith', time: '1 day ago', type: 'search' },
    { id: 4, action: 'Document uploaded', name: 'Burial_Record_045.jpg', time: '2 days ago', type: 'upload' },
    { id: 5, action: 'Map marker added', name: 'Plot B-308', time: '3 days ago', type: 'map' },
  ];

  const stats = [
    {
      title: 'Total Records',
      value: totalRecords,
      icon: '📚',
      change: '+2 this week',
      color: 'blue'
    },
    {
      title: 'Plot Markers',
      value: '45',
      icon: '📍',
      change: '+5 this month',
      color: 'green'
    },
    {
      title: 'Recent Deaths',
      value: recentDeaths,
      icon: '🕊️',
      change: 'Last 5 years',
      color: 'purple'
    },
    {
      title: 'Average Age',
      value: `${averageAge} years`,
      icon: '📊',
      change: 'All records',
      color: 'amber'
    }
  ];

  const plotSections = [
    { name: 'Section A', occupied: 12, total: 20, color: 'bg-blue-500' },
    { name: 'Section B', occupied: 8, total: 15, color: 'bg-green-500' },
    { name: 'Section C', occupied: 15, total: 18, color: 'bg-purple-500' },
    { name: 'Section D', occupied: 10, total: 25, color: 'bg-amber-500' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg shadow-lg p-6 text-white">
        <h2 className="text-3xl font-bold mb-2">Cemetery Dashboard</h2>
        <p className="text-blue-100">Overview of your cemetery management system</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`text-4xl`}>{stat.icon}</div>
              <div className={`px-3 py-1 bg-${stat.color}-100 text-${stat.color}-700 rounded-full text-xs font-medium`}>
                {stat.change}
              </div>
            </div>
            <h3 className="text-gray-600 dark:text-gray-400 text-sm font-medium mb-1">{stat.title}</h3>
            <p className="text-3xl font-bold text-gray-800 dark:text-white">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Plot Occupancy */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4">Plot Occupancy by Section</h3>
          <div className="space-y-4">
            {plotSections.map((section, index) => {
              const percentage = (section.occupied / section.total) * 100;
              return (
                <div key={index}>
                  <div className="flex justify-between mb-2">
                    <span className="font-medium text-gray-700 dark:text-gray-300">{section.name}</span>
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      {section.occupied}/{section.total} occupied
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
                    <div
                      className={`h-full ${section.color} transition-all duration-500 rounded-full`}
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    {percentage.toFixed(0)}% occupied
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {recentActivities.map((activity) => (
              <div
                key={activity.id}
                  className="flex items-start p-3 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors"
              >
                <div className="mr-3">
                  {activity.type === 'add' && <span className="text-2xl">➕</span>}
                  {activity.type === 'update' && <span className="text-2xl">✏️</span>}
                  {activity.type === 'search' && <span className="text-2xl">🔍</span>}
                  {activity.type === 'upload' && <span className="text-2xl">📤</span>}
                  {activity.type === 'map' && <span className="text-2xl">🗺️</span>}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-800 dark:text-gray-200">{activity.action}</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">{activity.name}</p>
                </div>
                <span className="text-xs text-gray-400 dark:text-gray-500">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4">Record Highlights</h3>
          <div className="space-y-4">
            <div className="border-l-4 border-blue-500 pl-4">
              <p className="text-sm text-gray-600 dark:text-gray-400">Oldest Birth Record</p>
              <p className="font-semibold text-gray-800 dark:text-gray-200">{oldestRecord.name}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Born: {new Date(oldestRecord.dateOfBirth).getFullYear()}
              </p>
            </div>
            <div className="border-l-4 border-purple-500 pl-4">
              <p className="text-sm text-gray-600 dark:text-gray-400">Most Recent</p>
              <p className="font-semibold text-gray-800 dark:text-gray-200">{newestRecord.name}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Died: {new Date(newestRecord.dateOfDeath).toLocaleDateString()}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3">
            <button className="flex flex-col items-center justify-center p-4 bg-blue-50 dark:bg-blue-900/20 hover:bg-blue-100 dark:hover:bg-blue-900/40 rounded-lg transition-colors">
              <span className="text-2xl mb-2">📄</span>
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Add Record</span>
            </button>
            <button className="flex flex-col items-center justify-center p-4 bg-green-50 dark:bg-green-900/20 hover:bg-green-100 dark:hover:bg-green-900/40 rounded-lg transition-colors">
              <span className="text-2xl mb-2">📍</span>
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Add Marker</span>
            </button>
            <button className="flex flex-col items-center justify-center p-4 bg-purple-50 dark:bg-purple-900/20 hover:bg-purple-100 dark:hover:bg-purple-900/40 rounded-lg transition-colors">
              <span className="text-2xl mb-2">📊</span>
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Export Data</span>
            </button>
            <button className="flex flex-col items-center justify-center p-4 bg-amber-50 dark:bg-amber-900/20 hover:bg-amber-100 dark:hover:bg-amber-900/40 rounded-lg transition-colors">
              <span className="text-2xl mb-2">⚙️</span>
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Settings</span>
            </button>
          </div>
        </div>
      </div>

      {/* Upcoming Burials Widget */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
        <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
          <span>⚰️</span>
          Upcoming Services
        </h3>
        {mockUpcomingBurials.filter(b => new Date(b.date) >= new Date()).slice(0, 3).length > 0 ? (
          <div className="space-y-3">
            {mockUpcomingBurials
              .filter(b => new Date(b.date) >= new Date())
              .sort((a, b) => new Date(a.date) - new Date(b.date))
              .slice(0, 3)
              .map((burial) => {
                const formatDate = (dateString) => {
                  const date = new Date(dateString);
                  return date.toLocaleDateString('en-US', {
                    weekday: 'short',
                    month: 'short',
                    day: 'numeric'
                  });
                };
                
                return (
                  <div
                    key={burial.id}
                    className="flex items-center justify-between p-3 bg-gradient-to-r from-purple-50 to-indigo-50 dark:from-purple-900/20 dark:to-indigo-900/20 rounded-lg hover:shadow-md transition-all border border-purple-200 dark:border-purple-800"
                  >
                    <div className="flex items-center gap-3">
                      <div className="text-center min-w-[50px]">
                        <div className="text-xl font-bold text-purple-600 dark:text-purple-400">
                          {new Date(burial.date).getDate()}
                        </div>
                        <div className="text-xs text-gray-600 dark:text-gray-400 uppercase">
                          {new Date(burial.date).toLocaleDateString('en-US', { month: 'short' })}
                        </div>
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-gray-800 dark:text-gray-200">{burial.deceasedName}</p>
                        <p className="text-xs text-gray-600 dark:text-gray-400">
                          {burial.time} • {burial.plotId}
                        </p>
                      </div>
                    </div>
                    <span className={`px-2 py-1 rounded text-xs ${
                      burial.status === 'confirmed' 
                        ? 'bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-400' 
                        : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-400'
                    }`}>
                      {burial.status}
                    </span>
                  </div>
                );
              })}
          </div>
        ) : (
          <div className="text-center py-8">
            <p className="text-gray-500 dark:text-gray-400 text-sm">No upcoming services</p>
          </div>
        )}
        <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
          <a href="#" className="text-sm text-purple-600 dark:text-purple-400 hover:underline">
            View full calendar →
          </a>
        </div>
      </div>

      {/* Recently Viewed & Favorites */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recently Viewed */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
            <span>🕒</span>
            Recently Viewed
          </h3>
          {recentlyViewed.length > 0 ? (
            <div className="space-y-3">
              {recentlyViewed.slice(0, 5).map((recordId) => {
                const record = mockBurialRecords.find(r => r.id === recordId);
                if (!record) return null;
                return (
                  <div
                    key={recordId}
                    className="flex items-center justify-between p-3 bg-gradient-to-r from-gray-50 to-blue-50 dark:from-gray-700 dark:to-blue-900/20 rounded-lg hover:shadow-md transition-all cursor-pointer"
                  >
                    <div className="flex-1">
                      <p className="font-semibold text-gray-800 dark:text-gray-200">{record.name}</p>
                      <p className="text-xs text-gray-600 dark:text-gray-400">{record.plotId}</p>
                    </div>
                    {favorites.includes(recordId) && (
                      <span className="text-yellow-500 text-xl" title="Favorited">⭐</span>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-500 dark:text-gray-400 text-sm">No recently viewed records</p>
              <p className="text-xs text-gray-400 dark:text-gray-500 mt-2">
                Click on burial records to see them here
              </p>
            </div>
          )}
        </div>

        {/* Favorites */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
            <span>⭐</span>
            Favorite Records
          </h3>
          {favorites.length > 0 ? (
            <div className="space-y-3">
              {favorites.slice(0, 5).map((recordId) => {
                const record = mockBurialRecords.find(r => r.id === recordId);
                if (!record) return null;
                const age = new Date(record.dateOfDeath).getFullYear() - new Date(record.dateOfBirth).getFullYear();
                return (
                  <div
                    key={recordId}
                    className="flex items-center justify-between p-3 bg-gradient-to-r from-yellow-50 to-amber-50 dark:from-yellow-900/20 dark:to-amber-900/20 rounded-lg hover:shadow-md transition-all cursor-pointer border border-yellow-200 dark:border-yellow-800"
                  >
                    <div className="flex-1">
                      <p className="font-semibold text-gray-800 dark:text-gray-200 flex items-center gap-2">
                        <span className="text-yellow-500">⭐</span>
                        {record.name}
                      </p>
                      <p className="text-xs text-gray-600 dark:text-gray-400">
                        {record.plotId} • Age {age}
                      </p>
                    </div>
                  </div>
                );
              })}
              {favorites.length > 5 && (
                <p className="text-xs text-center text-gray-500 dark:text-gray-400 mt-3">
                  +{favorites.length - 5} more favorites
                </p>
              )}
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-500 dark:text-gray-400 text-sm">No favorite records yet</p>
              <p className="text-xs text-gray-400 dark:text-gray-500 mt-2">
                Star records to add them to favorites
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

