# AgentKit Cemetery Manager - MVP Prototype

A modern, UI-first prototype for digitizing cemetery burial records and managing grave plots. Built with React, Tailwind CSS, and Leaflet.js.

![AgentKit Cemetery Manager](https://img.shields.io/badge/Status-MVP%20Prototype-blue)
![React](https://img.shields.io/badge/React-18-61dafb)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.0-38bdf8)

## 🎯 Overview

AgentKit is designed to help small cemeteries digitize their burial records and manage grave plots efficiently. This is a front-end prototype showcasing core functionality without backend integration.

## ✨ Features

### 1. **Upload & OCR Simulation** 📄
- Upload images of old burial records (scanned documents)
- Simulated OCR text extraction with realistic delay
- Display uploaded images alongside extracted text
- Clean, intuitive interface for document processing

### 2. **Interactive Grave Plot Mapping** 🗺️
- Interactive map powered by Leaflet.js and OpenStreetMap
- Click-to-add grave plot markers with GPS coordinates
- Store plot metadata (name, ID, coordinates)
- View and manage all plot markers in a sidebar
- Delete and edit plot information
- No API keys required

### 3. **Search Burial Records** 🔍
- Real-time search functionality
- Filter by name, plot ID, or date
- Display results in clean card layout
- Mock data included for demonstration
- Shows birth date, death date, and plot location

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ and npm installed
- Modern web browser

### Installation

1. Navigate to the project directory:
```bash
cd "Cem Management Saas"
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to the local URL shown (typically `http://localhost:5173`)

## 📁 Project Structure

```
Cem Management Saas/
├── src/
│   ├── components/
│   │   ├── UploadOCR.jsx      # Document upload and OCR simulation
│   │   ├── GraveMap.jsx       # Interactive map with plot markers
│   │   └── SearchRecords.jsx  # Search functionality
│   ├── data/
│   │   └── mockData.js        # Mock burial records
│   ├── App.jsx                # Main application component
│   ├── index.css              # Tailwind CSS imports
│   └── main.jsx               # Application entry point
├── index.html                 # HTML template
├── tailwind.config.js         # Tailwind configuration
├── vite.config.js             # Vite configuration
└── package.json               # Dependencies
```

## 🎨 Technology Stack

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Leaflet.js** - Interactive maps
- **React-Leaflet** - React components for Leaflet

## 💡 Key Features Explained

### Upload & OCR Component
- Accepts image files (PNG, JPG, PDF)
- 2-second simulated processing delay
- Displays mock extracted text that resembles real burial records
- Responsive grid layout for image and text

### Grave Map Component
- OpenStreetMap tiles (no API key needed)
- Click anywhere to drop a marker
- Add custom names/IDs to each plot
- Automatic GPS coordinate capture
- Sidebar showing all markers with delete functionality

### Search Component
- Instant search filtering
- Searches across name, plot ID, and dates
- Responsive card-based layout
- Shows match count
- 8 pre-loaded mock records

## 🔧 Customization

### Changing Map Center Location

Edit `src/components/GraveMap.jsx`:
```javascript
const defaultCenter = [40.7128, -74.0060]; // [latitude, longitude]
```

### Adding More Mock Records

Edit `src/data/mockData.js` and add entries to the `mockBurialRecords` array.

### Styling Modifications

All components use Tailwind CSS classes. Modify classes directly in component files or extend the theme in `tailwind.config.js`.

## 🎬 Demo Workflow

1. **Start at Upload Tab**: Upload a sample document image to see OCR simulation
2. **Navigate to Plot Mapping**: Click on the map to add grave plot markers with names
3. **Go to Search**: Search for the pre-loaded mock records by name or plot ID

## 📝 Notes

- **No Backend**: All data is stored in local state and resets on page refresh
- **No Authentication**: This is a UI prototype without user management
- **No Database**: Uses hardcoded mock data for demonstration
- **No External APIs**: Leaflet uses free OpenStreetMap tiles

## 🚧 Future Enhancements (Production)

- Backend integration (Node.js/Express or similar)
- Database for persistent storage (PostgreSQL, MongoDB)
- User authentication and authorization
- Real OCR integration (Tesseract.js, Google Vision API)
- Export functionality (CSV, PDF reports)
- Photo gallery for each grave site
- Family tree connections
- Payment processing for SaaS model

## 📄 License

This is a prototype/demo project. All rights reserved.

## 🤝 Contributing

This is a private prototype for partner demonstration. Not currently accepting external contributions.

## 📧 Contact

For questions about this prototype, please contact the development team.

---

**Built with ❤️ for cemetery digitization**
