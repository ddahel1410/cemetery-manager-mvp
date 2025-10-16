import { useState } from 'react';
import { useNotification } from '../context/NotificationContext';

const UploadOCR = () => {
  const [uploadedImage, setUploadedImage] = useState(null);
  const [extractedText, setExtractedText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const { showNotification } = useNotification();

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      showNotification('Image uploaded successfully!', 'success');
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedImage(reader.result);
        simulateOCR();
      };
      reader.readAsDataURL(file);
    }
  };

  const simulateOCR = () => {
    setIsProcessing(true);
    setExtractedText('');
    showNotification('Processing document with OCR...', 'info');
    
    // Simulate OCR processing delay
    setTimeout(() => {
      const mockExtractedText = `BURIAL RECORD
      
Name: Margaret Elizabeth Thompson
Date of Birth: March 15, 1928
Date of Death: November 22, 2015
Plot Location: Section C, Row 12, Plot 45
Cemetery: Riverside Memorial Gardens
Next of Kin: Robert Thompson (Son)
Burial Date: November 25, 2015

Additional Notes:
- Traditional burial service
- Oak casket
- Memorial headstone erected December 2015`;
      
      setExtractedText(mockExtractedText);
      setIsProcessing(false);
      showNotification('OCR completed! Text extracted successfully.', 'success');
    }, 2000);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">Upload & OCR Simulation</h2>
      <p className="text-gray-600 dark:text-gray-400 mb-6">
        Upload an image of a burial record to extract text information (simulated)
      </p>

      <div className="mb-6">
        <label
          htmlFor="file-upload"
          className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
        >
          <div className="flex flex-col items-center justify-center pt-5 pb-6">
            <svg
              className="w-12 h-12 text-gray-400 mb-3"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
              />
            </svg>
            <p className="mb-2 text-sm text-gray-500 dark:text-gray-400">
              <span className="font-semibold">Click to upload</span> or drag and drop
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">PNG, JPG or PDF (MAX. 10MB)</p>
          </div>
          <input
            id="file-upload"
            type="file"
            className="hidden"
            accept="image/*,.pdf"
            onChange={handleImageUpload}
          />
        </label>
      </div>

      {uploadedImage && (
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-3">Uploaded Image</h3>
            <img
              src={uploadedImage}
              alt="Uploaded burial record"
              className="w-full rounded-lg border border-gray-200 shadow-sm"
            />
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-3">
              Extracted Text
              {isProcessing && (
                <span className="ml-2 text-sm text-blue-600 animate-pulse">
                  Processing...
                </span>
              )}
            </h3>
            <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4 border border-gray-200 dark:border-gray-700 min-h-[300px]">
              {isProcessing ? (
                <div className="flex items-center justify-center h-full">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                </div>
              ) : (
                <pre className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap font-mono">
                  {extractedText}
                </pre>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UploadOCR;

