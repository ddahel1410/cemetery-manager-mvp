import { useState, useEffect } from 'react';
import { mockBurialRecords } from '../data/mockData';
import { useNotification } from '../context/NotificationContext';
import { useFavorites } from '../context/FavoritesContext';
import RecordDetails from './RecordDetails';

const SearchRecordsEnhanced = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredRecords, setFilteredRecords] = useState(mockBurialRecords);
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [showFilters, setShowFilters] = useState(false);
  
  // Advanced filter states
  const [filters, setFilters] = useState({
    startYear: '',
    endYear: '',
    minAge: '',
    maxAge: '',
    section: 'all',
    showFavorites: false
  });

  const { showNotification } = useNotification();
  const { favorites } = useFavorites();

  // Get unique sections from records
  const sections = ['all', ...new Set(mockBurialRecords.map(r => r.plotId.split('-')[0]))];

  // Apply all filters
  useEffect(() => {
    let result = mockBurialRecords;

    // Text search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter((record) =>
        record.name.toLowerCase().includes(query) ||
        record.plotId.toLowerCase().includes(query) ||
        record.dateOfBirth.includes(query) ||
        record.dateOfDeath.includes(query)
      );
    }

    // Date range filter (death year)
    if (filters.startYear) {
      result = result.filter(record => {
        const year = new Date(record.dateOfDeath).getFullYear();
        return year >= parseInt(filters.startYear);
      });
    }
    if (filters.endYear) {
      result = result.filter(record => {
        const year = new Date(record.dateOfDeath).getFullYear();
        return year <= parseInt(filters.endYear);
      });
    }

    // Age filter
    if (filters.minAge || filters.maxAge) {
      result = result.filter(record => {
        const age = calculateAge(record.dateOfBirth, record.dateOfDeath);
        const meetsMin = !filters.minAge || age >= parseInt(filters.minAge);
        const meetsMax = !filters.maxAge || age <= parseInt(filters.maxAge);
        return meetsMin && meetsMax;
      });
    }

    // Section filter
    if (filters.section !== 'all') {
      result = result.filter(record => 
        record.plotId.startsWith(filters.section)
      );
    }

    // Favorites filter
    if (filters.showFavorites) {
      result = result.filter(record => favorites.includes(record.id));
    }

    setFilteredRecords(result);
  }, [searchQuery, filters, favorites]);

  const handleSearch = (event) => {
    setSearchQuery(event.target.value);
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({
      startYear: '',
      endYear: '',
      minAge: '',
      maxAge: '',
      section: 'all',
      showFavorites: false
    });
    setSearchQuery('');
    showNotification('Filters cleared', 'info');
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const calculateAge = (birth, death) => {
    const birthDate = new Date(birth);
    const deathDate = new Date(death);
    return deathDate.getFullYear() - birthDate.getFullYear();
  };

  const exportToCSV = () => {
    const headers = ['Name', 'Date of Birth', 'Date of Death', 'Plot ID', 'Age'];
    const csvData = filteredRecords.map(record => [
      record.name,
      record.dateOfBirth,
      record.dateOfDeath,
      record.plotId,
      calculateAge(record.dateOfBirth, record.dateOfDeath)
    ]);

    const csvContent = [
      headers.join(','),
      ...csvData.map(row => row.join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `burial-records-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    showNotification(`Exported ${filteredRecords.length} records to CSV`, 'success');
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Search Burial Records</h2>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Search by name, plot ID, or date to find burial records
          </p>
        </div>
        <button
          onClick={exportToCSV}
          className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors shadow-md"
        >
          <span>📥</span>
          <span>Export CSV</span>
        </button>
      </div>

      {/* Search Bar and View Toggle */}
      <div className="flex flex-col sm:flex-row gap-4 mb-4">
        <div className="relative flex-1">
          <input
            type="text"
            placeholder="Search by name, plot ID, or date..."
            value={searchQuery}
            onChange={handleSearch}
            className="w-full px-4 py-3 pl-12 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <svg
            className="absolute left-4 top-3.5 h-5 w-5 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`px-4 py-2 rounded-lg transition-colors flex items-center gap-2 ${
              showFilters
                ? 'bg-purple-600 text-white'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            <span>🔍</span>
            <span>Filters</span>
          </button>
          <button
            onClick={() => setViewMode('grid')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              viewMode === 'grid'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            ▦ Grid
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              viewMode === 'list'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            ☰ List
          </button>
        </div>
      </div>

      {/* Advanced Filters Panel */}
      {showFilters && (
        <div className="mb-6 p-4 bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 rounded-lg border border-purple-200 dark:border-purple-800 animate-slideIn">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold text-gray-800 dark:text-white flex items-center gap-2">
              <span>⚙️</span>
              Advanced Filters
            </h3>
            <button
              onClick={clearFilters}
              className="text-sm text-purple-600 dark:text-purple-400 hover:text-purple-800 dark:hover:text-purple-300 underline"
            >
              Clear All
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Date Range */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Death Year (From)
              </label>
              <input
                type="number"
                placeholder="e.g., 1950"
                value={filters.startYear}
                onChange={(e) => handleFilterChange('startYear', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Death Year (To)
              </label>
              <input
                type="number"
                placeholder="e.g., 2020"
                value={filters.endYear}
                onChange={(e) => handleFilterChange('endYear', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
              />
            </div>

            {/* Age Range */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Min Age
              </label>
              <input
                type="number"
                placeholder="e.g., 18"
                value={filters.minAge}
                onChange={(e) => handleFilterChange('minAge', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Max Age
              </label>
              <input
                type="number"
                placeholder="e.g., 90"
                value={filters.maxAge}
                onChange={(e) => handleFilterChange('maxAge', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
              />
            </div>

            {/* Section Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Section
              </label>
              <select
                value={filters.section}
                onChange={(e) => handleFilterChange('section', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
              >
                {sections.map(section => (
                  <option key={section} value={section}>
                    {section === 'all' ? 'All Sections' : `Section ${section}`}
                  </option>
                ))}
              </select>
            </div>

            {/* Favorites Toggle */}
            <div className="flex items-end">
              <label className="flex items-center space-x-2 cursor-pointer bg-white dark:bg-gray-800 px-4 py-2 rounded-lg border-2 border-gray-300 dark:border-gray-600 hover:border-yellow-400 dark:hover:border-yellow-500 transition-colors w-full">
                <input
                  type="checkbox"
                  checked={filters.showFavorites}
                  onChange={(e) => handleFilterChange('showFavorites', e.target.checked)}
                  className="w-4 h-4 text-yellow-600 rounded focus:ring-yellow-500"
                />
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-1">
                  <span>⭐</span>
                  Favorites Only
                </span>
              </label>
            </div>
          </div>

          {/* Active Filters Summary */}
          {(filters.startYear || filters.endYear || filters.minAge || filters.maxAge || filters.section !== 'all' || filters.showFavorites) && (
            <div className="mt-4 pt-4 border-t border-purple-200 dark:border-purple-800">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                <strong>Active filters:</strong>{' '}
                {filters.startYear && `Death after ${filters.startYear}`}
                {filters.startYear && filters.endYear && ', '}
                {filters.endYear && `before ${filters.endYear}`}
                {(filters.startYear || filters.endYear) && (filters.minAge || filters.maxAge) && ' • '}
                {filters.minAge && `Age ${filters.minAge}+`}
                {filters.minAge && filters.maxAge && '-'}
                {filters.maxAge && !filters.minAge && `Age up to ${filters.maxAge}`}
                {filters.maxAge && filters.minAge && filters.maxAge}
                {(filters.startYear || filters.endYear || filters.minAge || filters.maxAge) && filters.section !== 'all' && ' • '}
                {filters.section !== 'all' && `Section ${filters.section}`}
                {(filters.startYear || filters.endYear || filters.minAge || filters.maxAge || filters.section !== 'all') && filters.showFavorites && ' • '}
                {filters.showFavorites && '⭐ Favorites'}
              </p>
            </div>
          )}
        </div>
      )}

      {/* Results */}
      {filteredRecords.length > 0 ? (
        <>
          <div className={viewMode === 'grid' ? 'grid md:grid-cols-2 gap-4' : 'space-y-3'}>
            {filteredRecords.map((record) => (
              <div
                key={record.id}
                onClick={() => setSelectedRecord(record)}
                className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:shadow-lg transition-all bg-gradient-to-br from-white to-gray-50 dark:from-gray-700 dark:to-gray-800 cursor-pointer relative"
              >
                {favorites.includes(record.id) && (
                  <div className="absolute top-2 right-2">
                    <span className="text-2xl" title="Favorite">⭐</span>
                  </div>
                )}
                <div className="flex justify-between items-start mb-3">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-800 dark:text-white flex items-center gap-2">
                      {record.name}
                      <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                        📸 📱 🖨️
                      </span>
                    </h3>
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 mt-2">
                      {record.plotId}
                    </span>
                  </div>
                </div>
                <div className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">🎂 Born:</span>
                    <span>{formatDate(record.dateOfBirth)}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-medium">🕊️ Died:</span>
                    <span>{formatDate(record.dateOfDeath)}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-medium">📍 Location:</span>
                    <span>{record.plotId}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-medium">⏳ Age:</span>
                    <span>{calculateAge(record.dateOfBirth, record.dateOfDeath)} years</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="text-center py-12">
          <svg
            className="mx-auto h-12 w-12 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <p className="mt-4 text-gray-500">No records found matching your search</p>
        </div>
      )}

      <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700 flex justify-between items-center">
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Showing {filteredRecords.length} of {mockBurialRecords.length} records
        </p>
        <p className="text-xs text-gray-400 dark:text-gray-500">
          💡 Tip: Click on a record to view photos, generate QR code & print
        </p>
      </div>

      {/* Record Details Modal with QR Code & Print */}
      {selectedRecord && (
        <RecordDetails 
          record={selectedRecord} 
          onClose={() => setSelectedRecord(null)} 
        />
      )}
    </div>
  );
};

export default SearchRecordsEnhanced;

