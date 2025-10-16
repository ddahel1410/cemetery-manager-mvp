import { useState } from 'react';
import { mockBurialRecords } from '../data/mockData';

const SearchRecords = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredRecords, setFilteredRecords] = useState(mockBurialRecords);

  const handleSearch = (event) => {
    const query = event.target.value.toLowerCase();
    setSearchQuery(query);

    if (query === '') {
      setFilteredRecords(mockBurialRecords);
    } else {
      const filtered = mockBurialRecords.filter((record) =>
        record.name.toLowerCase().includes(query) ||
        record.plotId.toLowerCase().includes(query) ||
        record.dateOfBirth.includes(query) ||
        record.dateOfDeath.includes(query)
      );
      setFilteredRecords(filtered);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Search Burial Records</h2>
      <p className="text-gray-600 mb-6">
        Search by name, plot ID, or date to find burial records
      </p>

      <div className="mb-6">
        <div className="relative">
          <input
            type="text"
            placeholder="Search by name, plot ID, or date..."
            value={searchQuery}
            onChange={handleSearch}
            className="w-full px-4 py-3 pl-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
      </div>

      <div className="space-y-3">
        {filteredRecords.length > 0 ? (
          filteredRecords.map((record) => (
            <div
              key={record.id}
              className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow bg-gray-50"
            >
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-800">
                    {record.name}
                  </h3>
                  <div className="mt-2 space-y-1 text-sm text-gray-600">
                    <p>
                      <span className="font-medium">Born:</span>{' '}
                      {formatDate(record.dateOfBirth)}
                    </p>
                    <p>
                      <span className="font-medium">Died:</span>{' '}
                      {formatDate(record.dateOfDeath)}
                    </p>
                    <p>
                      <span className="font-medium">Plot Location:</span>{' '}
                      {record.plotId}
                    </p>
                  </div>
                </div>
                <div className="ml-4">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    {record.plotId}
                  </span>
                </div>
              </div>
            </div>
          ))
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
      </div>

      <div className="mt-6 pt-6 border-t border-gray-200">
        <p className="text-sm text-gray-500">
          Showing {filteredRecords.length} of {mockBurialRecords.length} records
        </p>
      </div>
    </div>
  );
};

export default SearchRecords;


