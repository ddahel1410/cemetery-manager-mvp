import { useState, useEffect, useRef } from 'react';
import QRCode from 'qrcode';
import { useNotification } from '../context/NotificationContext';
import { useFavorites } from '../context/FavoritesContext';

const RecordDetails = ({ record, onClose }) => {
  const [qrCodeUrl, setQrCodeUrl] = useState('');
  const { showNotification } = useNotification();
  const { toggleFavorite, isFavorite, addToRecentlyViewed } = useFavorites();
  const printRef = useRef();

  useEffect(() => {
    // Add to recently viewed when modal opens
    addToRecentlyViewed(record.id);

    // Generate QR code when component mounts
    const generateQR = async () => {
      try {
        // Create a URL or text with grave info
        const graveInfo = `${record.name}\nPlot: ${record.plotId}\nBorn: ${record.dateOfBirth}\nDied: ${record.dateOfDeath}`;
        const qrUrl = await QRCode.toDataURL(graveInfo, {
          width: 300,
          margin: 2,
          color: {
            dark: '#000000',
            light: '#FFFFFF'
          }
        });
        setQrCodeUrl(qrUrl);
      } catch (err) {
        console.error('Error generating QR code:', err);
      }
    };

    generateQR();
  }, [record, addToRecentlyViewed]);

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

  const handlePrint = () => {
    window.print();
    showNotification('Print dialog opened', 'info');
  };

  const handleDownloadQR = () => {
    const link = document.createElement('a');
    link.download = `${record.name.replace(/\s+/g, '_')}_QR.png`;
    link.href = qrCodeUrl;
    link.click();
    showNotification('QR Code downloaded!', 'success');
  };

  const handleToggleFavorite = () => {
    toggleFavorite(record.id);
    if (isFavorite(record.id)) {
      showNotification('Removed from favorites', 'info');
    } else {
      showNotification('Added to favorites! ⭐', 'success');
    }
  };

  // Mock images
  const mockImages = [
    'https://images.unsplash.com/photo-1590073844006-33379778ae09?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=300&h=300&fit=crop',
  ];

  return (
    <>
      {/* Print Styles */}
      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          .print-content, .print-content * {
            visibility: visible;
          }
          .print-content {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            padding: 20px;
          }
          .no-print {
            display: none !important;
          }
          .print-header {
            text-align: center;
            margin-bottom: 30px;
            border-bottom: 2px solid #000;
            padding-bottom: 20px;
          }
          .print-section {
            margin-bottom: 20px;
            page-break-inside: avoid;
          }
        }
      `}</style>

      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 no-print">
        <div className="bg-white dark:bg-gray-800 rounded-lg max-w-5xl w-full max-h-[90vh] overflow-y-auto">
          {/* Action Buttons - Hidden in print */}
          <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center no-print">
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white flex items-center gap-2">
              {record.name}
              {isFavorite(record.id) && (
                <span className="text-yellow-500" title="Favorited">⭐</span>
              )}
            </h3>
            <div className="flex gap-2">
              <button
                onClick={handleToggleFavorite}
                className={`px-4 py-2 rounded-lg transition-colors flex items-center gap-2 ${
                  isFavorite(record.id)
                    ? 'bg-yellow-500 text-white hover:bg-yellow-600'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
                title={isFavorite(record.id) ? 'Remove from favorites' : 'Add to favorites'}
              >
                <span className="text-xl">{isFavorite(record.id) ? '⭐' : '☆'}</span>
                {isFavorite(record.id) ? 'Favorited' : 'Favorite'}
              </button>
              <button
                onClick={handlePrint}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
              >
                <span>🖨️</span>
                Print
              </button>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 text-2xl px-3"
              >
                ✕
              </button>
            </div>
          </div>

          {/* Printable Content */}
          <div className="print-content p-6">
            {/* Print Header - Only visible when printing */}
            <div className="print-header hidden print:block">
              <h1 className="text-3xl font-bold mb-2">Memorial Record</h1>
              <p className="text-gray-600">AgentKit Cemetery Manager</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Left Column - Photos */}
              <div className="print-section">
                <h4 className="font-semibold text-gray-700 dark:text-gray-300 mb-3 text-lg">
                  📷 Photo Gallery
                </h4>
                <div className="grid grid-cols-2 gap-2">
                  {mockImages.map((img, index) => (
                    <img
                      key={index}
                      src={img}
                      alt={`${record.name} photo ${index + 1}`}
                      className="w-full h-40 object-cover rounded-lg shadow-md"
                    />
                  ))}
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 no-print">
                  📷 Mock images from Unsplash (demo purposes)
                </p>
              </div>

              {/* Right Column - Details */}
              <div className="print-section">
                <h4 className="font-semibold text-gray-700 dark:text-gray-300 mb-3 text-lg">
                  📋 Details
                </h4>
                <div className="space-y-4 bg-gray-50 dark:bg-gray-900 p-6 rounded-lg">
                  <div className="border-l-4 border-blue-500 pl-4">
                    <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">Full Name</p>
                    <p className="text-lg font-bold dark:text-gray-200">{record.name}</p>
                  </div>
                  
                  <div className="border-l-4 border-green-500 pl-4">
                    <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">Date of Birth</p>
                    <p className="font-semibold dark:text-gray-200">{formatDate(record.dateOfBirth)}</p>
                  </div>
                  
                  <div className="border-l-4 border-purple-500 pl-4">
                    <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">Date of Death</p>
                    <p className="font-semibold dark:text-gray-200">{formatDate(record.dateOfDeath)}</p>
                  </div>
                  
                  <div className="border-l-4 border-amber-500 pl-4">
                    <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">Age at Death</p>
                    <p className="font-semibold dark:text-gray-200">
                      {calculateAge(record.dateOfBirth, record.dateOfDeath)} years
                    </p>
                  </div>
                  
                  <div className="border-l-4 border-red-500 pl-4">
                    <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">Plot Location</p>
                    <p className="font-semibold dark:text-gray-200">{record.plotId}</p>
                  </div>
                  
                  <div className="border-l-4 border-indigo-500 pl-4">
                    <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">GPS Coordinates</p>
                    <p className="font-mono text-sm dark:text-gray-200">
                      {record.location.lat}, {record.location.lng}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* QR Code Section */}
            <div className="mt-6 print-section">
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg p-6 border-2 border-blue-200 dark:border-blue-800">
                <h4 className="font-semibold text-gray-700 dark:text-gray-300 mb-4 text-lg flex items-center gap-2">
                  <span className="text-2xl">📱</span>
                  QR Code - Scan for Quick Access
                </h4>
                
                <div className="grid md:grid-cols-2 gap-6 items-center">
                  <div className="flex justify-center">
                    {qrCodeUrl && (
                      <div className="bg-white p-4 rounded-lg shadow-lg">
                        <img 
                          src={qrCodeUrl} 
                          alt="QR Code" 
                          className="w-64 h-64"
                        />
                      </div>
                    )}
                  </div>
                  
                  <div className="space-y-4">
                    <div className="bg-white dark:bg-gray-800 p-4 rounded-lg">
                      <h5 className="font-semibold text-gray-800 dark:text-white mb-2">
                        How to Use:
                      </h5>
                      <ol className="text-sm text-gray-600 dark:text-gray-300 space-y-2 list-decimal list-inside">
                        <li>Open camera app on your phone</li>
                        <li>Point at QR code to scan</li>
                        <li>View burial information instantly</li>
                        <li>Share with family members easily</li>
                      </ol>
                    </div>
                    
                    <button
                      onClick={handleDownloadQR}
                      className="no-print w-full px-4 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg hover:from-green-700 hover:to-emerald-700 transition-all shadow-md flex items-center justify-center gap-2"
                    >
                      <span>⬇️</span>
                      Download QR Code
                    </button>
                    
                    <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
                      💡 Print this QR code and place it at the grave site for visitors
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Additional Information */}
            <div className="mt-6 print-section">
              <div className="bg-gray-100 dark:bg-gray-900 p-6 rounded-lg">
                <h4 className="font-semibold text-gray-700 dark:text-gray-300 mb-3 text-lg">
                  ℹ️ Additional Information
                </h4>
                <div className="grid md:grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="text-gray-600 dark:text-gray-400 mb-1">Record ID</p>
                    <p className="font-mono font-semibold dark:text-gray-200">#{record.id.toString().padStart(6, '0')}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 dark:text-gray-400 mb-1">Section</p>
                    <p className="font-semibold dark:text-gray-200">{record.plotId.split('-')[0]}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 dark:text-gray-400 mb-1">Plot Number</p>
                    <p className="font-semibold dark:text-gray-200">{record.plotId.split('-')[1]}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Print Footer */}
            <div className="hidden print:block mt-8 pt-4 border-t border-gray-300 text-center text-sm text-gray-600">
              <p>Printed from AgentKit Cemetery Manager</p>
              <p>Generated: {new Date().toLocaleDateString()}</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default RecordDetails;

