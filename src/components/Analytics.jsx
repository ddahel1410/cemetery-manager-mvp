import { mockBurialRecords } from '../data/mockData';

const Analytics = () => {
  // Calculate statistics
  const totalRecords = mockBurialRecords.length;
  
  // Burial trends by decade
  const burialsByDecade = mockBurialRecords.reduce((acc, record) => {
    const year = new Date(record.dateOfDeath).getFullYear();
    const decade = Math.floor(year / 10) * 10;
    acc[decade] = (acc[decade] || 0) + 1;
    return acc;
  }, {});

  const decadeData = Object.entries(burialsByDecade)
    .sort(([a], [b]) => a - b)
    .map(([decade, count]) => ({
      decade: `${decade}s`,
      count,
      percentage: (count / totalRecords) * 100
    }));

  // Age distribution
  const ageRanges = {
    '0-30': 0,
    '31-50': 0,
    '51-70': 0,
    '71-90': 0,
    '90+': 0
  };

  mockBurialRecords.forEach(record => {
    const birth = new Date(record.dateOfBirth).getFullYear();
    const death = new Date(record.dateOfDeath).getFullYear();
    const age = death - birth;

    if (age <= 30) ageRanges['0-30']++;
    else if (age <= 50) ageRanges['31-50']++;
    else if (age <= 70) ageRanges['51-70']++;
    else if (age <= 90) ageRanges['71-90']++;
    else ageRanges['90+']++;
  });

  const maxAgeCount = Math.max(...Object.values(ageRanges));

  // Monthly trends (simulated)
  const monthlyData = [
    { month: 'Jan', burials: 2 },
    { month: 'Feb', burials: 1 },
    { month: 'Mar', burials: 3 },
    { month: 'Apr', burials: 1 },
    { month: 'May', burials: 0 },
    { month: 'Jun', burials: 2 },
    { month: 'Jul', burials: 1 },
    { month: 'Aug', burials: 3 },
    { month: 'Sep', burials: 2 },
    { month: 'Oct', burials: 1 },
    { month: 'Nov', burials: 2 },
    { month: 'Dec', burials: 1 },
  ];

  const maxMonthly = Math.max(...monthlyData.map(d => d.burials));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-blue-600 dark:from-indigo-900 dark:to-blue-900 rounded-lg shadow-lg p-6 text-white">
        <h2 className="text-3xl font-bold mb-2">📊 Analytics & Reports</h2>
        <p className="text-indigo-100">Comprehensive insights into cemetery data</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <div className="text-3xl mb-2">📈</div>
          <p className="text-sm text-gray-600 dark:text-gray-400">Growth Rate</p>
          <p className="text-2xl font-bold text-gray-800 dark:text-white">+12%</p>
          <p className="text-xs text-green-600 dark:text-green-400 mt-1">vs. last year</p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <div className="text-3xl mb-2">⏱️</div>
          <p className="text-sm text-gray-600 dark:text-gray-400">Avg. Age</p>
          <p className="text-2xl font-bold text-gray-800 dark:text-white">68 years</p>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">All records</p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <div className="text-3xl mb-2">📅</div>
          <p className="text-sm text-gray-600 dark:text-gray-400">This Year</p>
          <p className="text-2xl font-bold text-gray-800 dark:text-white">19 burials</p>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">2025 total</p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <div className="text-3xl mb-2">🎯</div>
          <p className="text-sm text-gray-600 dark:text-gray-400">Occupancy</p>
          <p className="text-2xl font-bold text-gray-800 dark:text-white">67%</p>
          <p className="text-xs text-amber-600 dark:text-amber-400 mt-1">45/67 plots</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Burial Trends by Decade */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4">
            Burial Trends by Decade
          </h3>
          <div className="space-y-4">
            {decadeData.map((item, index) => (
              <div key={index}>
                <div className="flex justify-between mb-2">
                  <span className="font-medium text-gray-700 dark:text-gray-300">{item.decade}</span>
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    {item.count} burials ({item.percentage.toFixed(0)}%)
                  </span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-indigo-500 to-blue-500 rounded-full transition-all duration-500"
                    style={{ width: `${item.percentage}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Age Distribution */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4">
            Age Distribution at Death
          </h3>
          <div className="space-y-4">
            {Object.entries(ageRanges).map(([range, count]) => (
              <div key={range}>
                <div className="flex justify-between mb-2">
                  <span className="font-medium text-gray-700 dark:text-gray-300">{range} years</span>
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    {count} people ({((count / totalRecords) * 100).toFixed(0)}%)
                  </span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all duration-500"
                    style={{ width: `${(count / maxAgeCount) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Monthly Activity Chart */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4">
            Monthly Activity (2025)
          </h3>
          <div className="flex items-end justify-between h-64 gap-2">
            {monthlyData.map((data, index) => (
              <div key={index} className="flex-1 flex flex-col items-center">
                <div className="w-full flex items-end justify-center h-full">
                  <div
                    className="w-full bg-gradient-to-t from-green-500 to-emerald-400 dark:from-green-700 dark:to-emerald-600 rounded-t-lg transition-all duration-500 hover:opacity-80 relative group"
                    style={{ height: `${(data.burials / maxMonthly) * 100}%`, minHeight: data.burials > 0 ? '10%' : '0' }}
                  >
                    <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-800 dark:bg-gray-700 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                      {data.burials} burials
                    </div>
                  </div>
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-2">{data.month}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Summary Stats */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4">
            Summary Statistics
          </h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <span className="text-gray-700 dark:text-gray-300">Total Records</span>
              <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">{totalRecords}</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <span className="text-gray-700 dark:text-gray-300">Available Plots</span>
              <span className="text-2xl font-bold text-green-600 dark:text-green-400">22</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
              <span className="text-gray-700 dark:text-gray-300">Reserved Plots</span>
              <span className="text-2xl font-bold text-purple-600 dark:text-purple-400">5</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-amber-50 dark:bg-amber-900/20 rounded-lg">
              <span className="text-gray-700 dark:text-gray-300">Recent (5 years)</span>
              <span className="text-2xl font-bold text-amber-600 dark:text-amber-400">
                {mockBurialRecords.filter(r => 
                  new Date(r.dateOfDeath).getFullYear() >= new Date().getFullYear() - 5
                ).length}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Export Section */}
      <div className="bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 rounded-lg shadow-md p-6">
        <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4">
          Export Reports
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="flex items-center justify-center gap-3 px-6 py-4 bg-white dark:bg-gray-700 rounded-lg shadow hover:shadow-lg transition-all">
            <span className="text-2xl">📊</span>
            <div className="text-left">
              <p className="font-semibold text-gray-800 dark:text-white">Analytics Report</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Full statistics PDF</p>
            </div>
          </button>
          <button className="flex items-center justify-center gap-3 px-6 py-4 bg-white dark:bg-gray-700 rounded-lg shadow hover:shadow-lg transition-all">
            <span className="text-2xl">📈</span>
            <div className="text-left">
              <p className="font-semibold text-gray-800 dark:text-white">Trend Analysis</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Excel spreadsheet</p>
            </div>
          </button>
          <button className="flex items-center justify-center gap-3 px-6 py-4 bg-white dark:bg-gray-700 rounded-lg shadow hover:shadow-lg transition-all">
            <span className="text-2xl">📋</span>
            <div className="text-left">
              <p className="font-semibold text-gray-800 dark:text-white">Custom Report</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Configure export</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Analytics;


