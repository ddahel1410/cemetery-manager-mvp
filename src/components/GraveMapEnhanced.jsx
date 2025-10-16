import { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents, Circle } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { useNotification } from '../context/NotificationContext';

// Fix for default marker icons in React-Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom icons for different plot statuses
const createIcon = (color) => {
  return L.divIcon({
    className: 'custom-icon',
    html: `<div style="background-color: ${color}; width: 25px; height: 25px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.3);"></div>`,
    iconSize: [25, 25],
    iconAnchor: [12, 12],
  });
};

const statusColors = {
  occupied: '#EF4444', // red
  available: '#10B981', // green
  reserved: '#F59E0B', // amber
};

// Component to handle map clicks
function MapClickHandler({ onMapClick }) {
  useMapEvents({
    click: (e) => {
      onMapClick(e.latlng);
    },
  });
  return null;
}

const GraveMapEnhanced = () => {
  const [markers, setMarkers] = useState([]);
  const [selectedMarker, setSelectedMarker] = useState(null);
  const [newPlotName, setNewPlotName] = useState('');
  const [plotStatus, setPlotStatus] = useState('occupied');
  const [showForm, setShowForm] = useState(false);
  const [tempLocation, setTempLocation] = useState(null);
  const [filterStatus, setFilterStatus] = useState('all');
  const { showNotification } = useNotification();

  // Default center (New York City area - you can change this)
  const defaultCenter = [40.7128, -74.0060];

  const handleMapClick = (latlng) => {
    setTempLocation(latlng);
    setShowForm(true);
    setSelectedMarker(null);
  };

  const handleAddMarker = () => {
    if (tempLocation && newPlotName.trim()) {
      const newMarker = {
        id: Date.now(),
        position: [tempLocation.lat, tempLocation.lng],
        name: newPlotName,
        plotId: `Plot-${markers.length + 1}`,
        status: plotStatus,
        coordinates: `${tempLocation.lat.toFixed(6)}, ${tempLocation.lng.toFixed(6)}`,
        dateAdded: new Date().toLocaleDateString(),
      };
      setMarkers([...markers, newMarker]);
      setNewPlotName('');
      setShowForm(false);
      setTempLocation(null);
      setPlotStatus('occupied');
      showNotification(`Plot marker "${newPlotName}" added successfully!`, 'success');
    }
  };

  const handleCancelAdd = () => {
    setShowForm(false);
    setTempLocation(null);
    setNewPlotName('');
    setPlotStatus('occupied');
  };

  const handleDeleteMarker = (markerId) => {
    const marker = markers.find(m => m.id === markerId);
    setMarkers(markers.filter((m) => m.id !== markerId));
    setSelectedMarker(null);
    showNotification(`Plot marker "${marker?.name}" deleted`, 'info');
  };

  const filteredMarkers = filterStatus === 'all' 
    ? markers 
    : markers.filter(m => m.status === filterStatus);

  const statusCounts = {
    occupied: markers.filter(m => m.status === 'occupied').length,
    available: markers.filter(m => m.status === 'available').length,
    reserved: markers.filter(m => m.status === 'reserved').length,
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Grave Plot Mapping</h2>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Click on the map to add grave plot markers with GPS coordinates
          </p>
        </div>
        <div className="flex gap-2">
          <div className="px-4 py-2 bg-green-100 text-green-700 rounded-lg text-sm">
            ✅ {statusCounts.available} Available
          </div>
          <div className="px-4 py-2 bg-red-100 text-red-700 rounded-lg text-sm">
            ⛔ {statusCounts.occupied} Occupied
          </div>
          <div className="px-4 py-2 bg-amber-100 text-amber-700 rounded-lg text-sm">
            📋 {statusCounts.reserved} Reserved
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          {/* Filter Buttons */}
          <div className="flex gap-2 mb-4">
            <button
              onClick={() => setFilterStatus('all')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                filterStatus === 'all'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              All ({markers.length})
            </button>
            <button
              onClick={() => setFilterStatus('occupied')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                filterStatus === 'occupied'
                  ? 'bg-red-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Occupied ({statusCounts.occupied})
            </button>
            <button
              onClick={() => setFilterStatus('available')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                filterStatus === 'available'
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Available ({statusCounts.available})
            </button>
            <button
              onClick={() => setFilterStatus('reserved')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                filterStatus === 'reserved'
                  ? 'bg-amber-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Reserved ({statusCounts.reserved})
            </button>
          </div>

          <div className="rounded-lg overflow-hidden border-2 border-gray-200 shadow-lg">
            <MapContainer
              center={defaultCenter}
              zoom={15}
              style={{ height: '500px', width: '100%' }}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <MapClickHandler onMapClick={handleMapClick} />
              {filteredMarkers.map((marker) => (
                <Marker 
                  key={marker.id} 
                  position={marker.position}
                  icon={createIcon(statusColors[marker.status])}
                >
                  <Popup>
                    <div className="text-sm">
                      <p className="font-semibold text-gray-800">{marker.name}</p>
                      <p className="text-gray-600 text-xs mt-1">{marker.plotId}</p>
                      <p className={`text-xs mt-1 px-2 py-1 rounded inline-block ${
                        marker.status === 'occupied' ? 'bg-red-100 text-red-700' :
                        marker.status === 'available' ? 'bg-green-100 text-green-700' :
                        'bg-amber-100 text-amber-700'
                      }`}>
                        {marker.status.toUpperCase()}
                      </p>
                      <p className="text-gray-500 text-xs mt-1">
                        {marker.coordinates}
                      </p>
                      <p className="text-gray-400 text-xs mt-1">
                        Added: {marker.dateAdded}
                      </p>
                    </div>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          </div>

          {showForm && (
            <div className="mt-4 p-4 bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-lg shadow-md">
              <h3 className="font-semibold text-gray-800 mb-3">📍 Add New Plot Marker</h3>
              <p className="text-sm text-gray-600 mb-3">
                Location: {tempLocation.lat.toFixed(6)}, {tempLocation.lng.toFixed(6)}
              </p>
              <input
                type="text"
                placeholder="Enter plot name or ID..."
                value={newPlotName}
                onChange={(e) => setNewPlotName(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 mb-3"
                onKeyPress={(e) => e.key === 'Enter' && handleAddMarker()}
              />
              <div className="mb-3">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Plot Status
                </label>
                <div className="flex gap-2">
                  <button
                    onClick={() => setPlotStatus('occupied')}
                    className={`flex-1 px-3 py-2 rounded-md transition-colors ${
                      plotStatus === 'occupied'
                        ? 'bg-red-600 text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    ⛔ Occupied
                  </button>
                  <button
                    onClick={() => setPlotStatus('available')}
                    className={`flex-1 px-3 py-2 rounded-md transition-colors ${
                      plotStatus === 'available'
                        ? 'bg-green-600 text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    ✅ Available
                  </button>
                  <button
                    onClick={() => setPlotStatus('reserved')}
                    className={`flex-1 px-3 py-2 rounded-md transition-colors ${
                      plotStatus === 'reserved'
                        ? 'bg-amber-600 text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    📋 Reserved
                  </button>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={handleAddMarker}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-md hover:from-blue-700 hover:to-purple-700 transition-all shadow-md"
                >
                  ✨ Add Marker
                </button>
                <button
                  onClick={handleCancelAdd}
                  className="flex-1 bg-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-400 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-1">
          <div className="bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700 shadow-md">
            <h3 className="font-semibold text-gray-800 dark:text-white mb-4">
              📌 Plot Markers ({markers.length})
            </h3>
            <div className="space-y-2 max-h-[400px] overflow-y-auto">
              {markers.length > 0 ? (
                markers.map((marker) => (
                  <div
                    key={marker.id}
                    className="bg-white dark:bg-gray-700 p-3 rounded-md border border-gray-200 dark:border-gray-600 hover:shadow-lg transition-all"
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <div 
                            className="w-3 h-3 rounded-full" 
                            style={{ backgroundColor: statusColors[marker.status] }}
                          ></div>
                          <p className="font-medium text-gray-800 dark:text-gray-200">{marker.name}</p>
                        </div>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{marker.plotId}</p>
                        <p className={`text-xs mt-1 px-2 py-0.5 rounded inline-block ${
                          marker.status === 'occupied' ? 'bg-red-100 text-red-700' :
                          marker.status === 'available' ? 'bg-green-100 text-green-700' :
                          'bg-amber-100 text-amber-700'
                        }`}>
                          {marker.status}
                        </p>
                        <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">{marker.coordinates}</p>
                      </div>
                      <button
                        onClick={() => handleDeleteMarker(marker.id)}
                        className="text-red-500 hover:text-red-700 ml-2"
                        title="Delete marker"
                      >
                        <svg
                          className="w-5 h-5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                          />
                        </svg>
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-sm text-gray-500 dark:text-gray-400 text-center py-8">
                  No markers yet. Click on the map to add plot locations.
                </p>
              )}
            </div>
          </div>

          <div className="mt-4 p-4 bg-gradient-to-br from-amber-50 to-yellow-50 border border-amber-200 rounded-lg shadow-md">
            <h4 className="font-medium text-amber-800 mb-2 flex items-center">
              <svg
                className="w-5 h-5 mr-2"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                  clipRule="evenodd"
                />
              </svg>
              Instructions
            </h4>
            <ul className="text-xs text-amber-700 space-y-1">
              <li>• Click anywhere on the map to add a plot marker</li>
              <li>• Choose plot status: Occupied, Available, or Reserved</li>
              <li>• GPS coordinates are saved automatically</li>
              <li>• Use filters to view specific plot types</li>
              <li>• Click markers to view details</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GraveMapEnhanced;

