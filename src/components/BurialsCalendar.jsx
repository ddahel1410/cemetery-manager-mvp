import { useState } from 'react';
import { mockUpcomingBurials } from '../data/mockData';
import { useNotification } from '../context/NotificationContext';

const BurialsCalendar = () => {
  const [burials, setBurials] = useState(mockUpcomingBurials);
  const [selectedBurial, setSelectedBurial] = useState(null);
  const [viewMode, setViewMode] = useState('list'); // 'list' or 'calendar'
  const { showNotification } = useNotification();

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'completed':
        return 'bg-gray-100 text-gray-800 border-gray-200';
      default:
        return 'bg-blue-100 text-blue-800 border-blue-200';
    }
  };

  const handleStatusChange = (burialId, newStatus) => {
    setBurials(burials.map(b => 
      b.id === burialId ? { ...b, status: newStatus } : b
    ));
    showNotification(`Burial status updated to ${newStatus}`, 'success');
  };

  const upcomingBurials = burials.filter(b => new Date(b.date) >= new Date()).sort((a, b) => new Date(a.date) - new Date(b.date));
  const pastBurials = burials.filter(b => new Date(b.date) < new Date()).sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-lg shadow-lg p-6 text-white">
        <h2 className="text-3xl font-bold mb-2">Burials Calendar</h2>
        <p className="text-purple-100">Schedule and manage upcoming burial services</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Upcoming</p>
              <p className="text-2xl font-bold text-gray-800 dark:text-white">{upcomingBurials.length}</p>
            </div>
            <span className="text-3xl">📅</span>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">This Week</p>
              <p className="text-2xl font-bold text-gray-800 dark:text-white">
                {upcomingBurials.filter(b => {
                  const burialDate = new Date(b.date);
                  const weekFromNow = new Date();
                  weekFromNow.setDate(weekFromNow.getDate() + 7);
                  return burialDate <= weekFromNow;
                }).length}
              </p>
            </div>
            <span className="text-3xl">📆</span>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Confirmed</p>
              <p className="text-2xl font-bold text-gray-800 dark:text-white">
                {burials.filter(b => b.status === 'confirmed').length}
              </p>
            </div>
            <span className="text-3xl">✅</span>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Pending</p>
              <p className="text-2xl font-bold text-gray-800 dark:text-white">
                {burials.filter(b => b.status === 'pending').length}
              </p>
            </div>
            <span className="text-3xl">⏳</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold text-gray-800 dark:text-white">Scheduled Services</h3>
          <button
            className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center gap-2"
            onClick={() => showNotification('Add new burial feature coming soon!', 'info')}
          >
            <span>➕</span>
            Schedule New Service
          </button>
        </div>

        {/* Upcoming Burials */}
        <div className="mb-8">
          <h4 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-4 flex items-center gap-2">
            <span>🔜</span>
            Upcoming Services
          </h4>
          {upcomingBurials.length > 0 ? (
            <div className="space-y-3">
              {upcomingBurials.map((burial) => (
                <div
                  key={burial.id}
                  className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:shadow-lg transition-all bg-gradient-to-r from-white to-gray-50 dark:from-gray-700 dark:to-gray-800"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-start gap-3">
                        <div className="text-center min-w-[60px]">
                          <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                            {new Date(burial.date).getDate()}
                          </div>
                          <div className="text-xs text-gray-600 dark:text-gray-400 uppercase">
                            {new Date(burial.date).toLocaleDateString('en-US', { month: 'short' })}
                          </div>
                        </div>
                        <div className="flex-1">
                          <h4 className="font-bold text-lg text-gray-800 dark:text-white">
                            {burial.deceasedName}
                          </h4>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2 text-sm text-gray-600 dark:text-gray-300">
                            <div className="flex items-center gap-2">
                              <span>🕐</span>
                              <span>{burial.time}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span>📍</span>
                              <span>Plot {burial.plotId}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span>👥</span>
                              <span>{burial.family}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span>⚰️</span>
                              <span>{burial.service}</span>
                            </div>
                          </div>
                          {burial.notes && (
                            <div className="mt-2 p-2 bg-blue-50 dark:bg-blue-900/20 rounded text-sm text-gray-700 dark:text-gray-300">
                              <strong>Note:</strong> {burial.notes}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(burial.status)}`}>
                        {burial.status.charAt(0).toUpperCase() + burial.status.slice(1)}
                      </span>
                      <button
                        onClick={() => setSelectedBurial(burial)}
                        className="text-sm text-purple-600 dark:text-purple-400 hover:underline"
                      >
                        View Details →
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500 dark:text-gray-400">
              <p>No upcoming services scheduled</p>
            </div>
          )}
        </div>

        {/* Past Burials */}
        {pastBurials.length > 0 && (
          <div>
            <h4 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-4 flex items-center gap-2">
              <span>📜</span>
              Past Services
            </h4>
            <div className="space-y-2">
              {pastBurials.slice(0, 3).map((burial) => (
                <div
                  key={burial.id}
                  className="border border-gray-200 dark:border-gray-700 rounded-lg p-3 bg-gray-50 dark:bg-gray-900 opacity-75"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-gray-800 dark:text-gray-200">{burial.deceasedName}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {formatDate(burial.date)} • {burial.plotId}
                      </p>
                    </div>
                    <span className="text-gray-400">✓ Completed</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Burial Details Modal */}
      {selectedBurial && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
          onClick={() => setSelectedBurial(null)}
        >
          <div
            className="bg-white dark:bg-gray-800 rounded-lg max-w-2xl w-full p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white">{selectedBurial.deceasedName}</h3>
              <button
                onClick={() => setSelectedBurial(null)}
                className="text-gray-400 hover:text-gray-600 text-2xl"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Date</p>
                  <p className="font-semibold dark:text-gray-200">{formatDate(selectedBurial.date)}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Time</p>
                  <p className="font-semibold dark:text-gray-200">{selectedBurial.time}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Plot Location</p>
                  <p className="font-semibold dark:text-gray-200">{selectedBurial.plotId}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Service Type</p>
                  <p className="font-semibold dark:text-gray-200">{selectedBurial.service}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Family Contact</p>
                  <p className="font-semibold dark:text-gray-200">{selectedBurial.family}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Phone</p>
                  <p className="font-semibold dark:text-gray-200">{selectedBurial.contactPhone}</p>
                </div>
              </div>

              {selectedBurial.notes && (
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Special Notes</p>
                  <p className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded dark:text-gray-200">
                    {selectedBurial.notes}
                  </p>
                </div>
              )}

              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Status</p>
                <select
                  value={selectedBurial.status}
                  onChange={(e) => {
                    handleStatusChange(selectedBurial.id, e.target.value);
                    setSelectedBurial({ ...selectedBurial, status: e.target.value });
                  }}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="pending">Pending</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="completed">Completed</option>
                </select>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => showNotification('Print feature coming soon!', 'info')}
                  className="flex-1 px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                >
                  🖨️ Print Details
                </button>
                <button
                  onClick={() => showNotification('Edit feature coming soon!', 'info')}
                  className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                >
                  ✏️ Edit Service
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BurialsCalendar;


