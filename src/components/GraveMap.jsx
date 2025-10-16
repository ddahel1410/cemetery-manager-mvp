import { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icons in React-Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Component to handle map clicks
function MapClickHandler({ onMapClick }) {
  useMapEvents({
    click: (e) => {
      onMapClick(e.latlng);
    },
  });
  return null;
}

const GraveMap = () => {
  const [markers, setMarkers] = useState([]);
  const [selectedMarker, setSelectedMarker] = useState(null);
  const [newPlotName, setNewPlotName] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [tempLocation, setTempLocation] = useState(null);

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
        coordinates: `${tempLocation.lat.toFixed(6)}, ${tempLocation.lng.toFixed(6)}`,
      };
      setMarkers([...markers, newMarker]);
      setNewPlotName('');
      setShowForm(false);
      setTempLocation(null);
    }
  };

  const handleCancelAdd = () => {
    setShowForm(false);
    setTempLocation(null);
    setNewPlotName('');
  };

  const handleDeleteMarker = (markerId) => {
    setMarkers(markers.filter((m) => m.id !== markerId));
    setSelectedMarker(null);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Grave Plot Mapping</h2>
      <p className="text-gray-600 mb-6">
        Click on the map to add grave plot markers with GPS coordinates
      </p>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="rounded-lg overflow-hidden border-2 border-gray-200 shadow-sm">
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
              {markers.map((marker) => (
                <Marker key={marker.id} position={marker.position}>
                  <Popup>
                    <div className="text-sm">
                      <p className="font-semibold text-gray-800">{marker.name}</p>
                      <p className="text-gray-600 text-xs mt-1">{marker.plotId}</p>
                      <p className="text-gray-500 text-xs mt-1">
                        {marker.coordinates}
                      </p>
                    </div>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          </div>

          {showForm && (
            <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <h3 className="font-semibold text-gray-800 mb-3">Add New Plot Marker</h3>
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
              <div className="flex gap-2">
                <button
                  onClick={handleAddMarker}
                  className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
                >
                  Add Marker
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
          <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
            <h3 className="font-semibold text-gray-800 mb-4">Plot Markers ({markers.length})</h3>
            <div className="space-y-2 max-h-[400px] overflow-y-auto">
              {markers.length > 0 ? (
                markers.map((marker) => (
                  <div
                    key={marker.id}
                    className="bg-white p-3 rounded-md border border-gray-200 hover:shadow-md transition-shadow"
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <p className="font-medium text-gray-800">{marker.name}</p>
                        <p className="text-xs text-gray-500 mt-1">{marker.plotId}</p>
                        <p className="text-xs text-gray-400 mt-1">{marker.coordinates}</p>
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
                <p className="text-sm text-gray-500 text-center py-8">
                  No markers yet. Click on the map to add plot locations.
                </p>
              )}
            </div>
          </div>

          <div className="mt-4 p-4 bg-amber-50 border border-amber-200 rounded-lg">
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
              <li>• Enter a name or ID for each plot</li>
              <li>• GPS coordinates are saved automatically</li>
              <li>• Click markers to view details</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GraveMap;


