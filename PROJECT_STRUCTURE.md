# 📁 Project Structure & Architecture

## Directory Tree

```
Cem Management Saas/
│
├── 📄 index.html                    # Main HTML entry point with Leaflet CSS
├── 📄 package.json                  # Dependencies and scripts
├── 📄 vite.config.js                # Vite bundler configuration
├── 📄 tailwind.config.js            # Tailwind CSS configuration
├── 📄 postcss.config.js             # PostCSS configuration
├── 📄 .gitignore                    # Git ignore rules
│
├── 📖 README.md                     # Main project documentation
├── 📖 QUICK_START.md                # 3-minute getting started guide
├── 📖 FEATURES.md                   # Detailed feature documentation
├── 📖 PROJECT_STRUCTURE.md          # This file
│
└── src/                             # Source code directory
    │
    ├── 📄 main.jsx                  # React app entry point
    ├── 📄 App.jsx                   # Main app component with routing/tabs
    ├── 📄 index.css                 # Global styles and Tailwind imports
    │
    ├── components/                  # React components
    │   ├── 📄 UploadOCR.jsx        # Upload & OCR simulation component
    │   ├── 📄 GraveMap.jsx         # Interactive map component
    │   └── 📄 SearchRecords.jsx    # Search functionality component
    │
    └── data/                        # Mock data and constants
        └── 📄 mockData.js          # Sample burial records
```

---

## Component Architecture

### 🔷 App.jsx (Main Container)
**Purpose**: Main application shell and navigation

**Responsibilities**:
- Tab-based navigation state management
- Header and footer layout
- Routing between Upload, Map, and Search views
- Global styling and layout structure

**Key Features**:
- Active tab tracking with useState
- Responsive header with logo
- Sticky navigation bar
- Fade-in animations for content switches

**State**:
```javascript
const [activeTab, setActiveTab] = useState('upload');
// Values: 'upload', 'map', 'search'
```

---

### 📄 UploadOCR.jsx
**Purpose**: Document upload and OCR text extraction simulation

**Responsibilities**:
- File upload handling
- Image preview display
- Simulated OCR processing
- Extracted text display

**Key Features**:
- Drag & drop upload interface
- FileReader API for image preview
- 2-second processing simulation
- Loading spinner during processing
- Split-view layout (image | text)

**State**:
```javascript
const [uploadedImage, setUploadedImage] = useState(null);
const [extractedText, setExtractedText] = useState('');
const [isProcessing, setIsProcessing] = useState(false);
```

**Flow**:
1. User uploads image → FileReader processes
2. Image displayed in preview
3. simulateOCR() triggered with 2s delay
4. Mock extracted text displayed

---

### 🗺️ GraveMap.jsx
**Purpose**: Interactive cemetery plot mapping with GPS coordinates

**Responsibilities**:
- Map rendering and interaction
- Marker management (add/delete)
- GPS coordinate capture
- Plot metadata storage

**Key Features**:
- Leaflet.js + React-Leaflet integration
- OpenStreetMap tiles (no API key)
- Click-to-add markers
- Marker popup information
- Sidebar with all markers listed
- Delete functionality
- Form for new marker input

**State**:
```javascript
const [markers, setMarkers] = useState([]);
const [selectedMarker, setSelectedMarker] = useState(null);
const [newPlotName, setNewPlotName] = useState('');
const [showForm, setShowForm] = useState(false);
const [tempLocation, setTempLocation] = useState(null);
```

**Marker Data Structure**:
```javascript
{
  id: timestamp,
  position: [lat, lng],
  name: "Plot Name",
  plotId: "Plot-1",
  coordinates: "lat, lng string"
}
```

**Flow**:
1. User clicks map → handleMapClick()
2. tempLocation saved, form shown
3. User enters name → handleAddMarker()
4. Marker added to state and rendered on map
5. Marker clickable for info popup

---

### 🔍 SearchRecords.jsx
**Purpose**: Real-time search across burial records

**Responsibilities**:
- Search input handling
- Record filtering logic
- Results display
- Empty state handling

**Key Features**:
- Instant filtering on keystroke
- Multi-field search (name, plot, dates)
- Card-based result layout
- Match count display
- Formatted date display
- Empty state with icon

**State**:
```javascript
const [searchQuery, setSearchQuery] = useState('');
const [filteredRecords, setFilteredRecords] = useState(mockBurialRecords);
```

**Search Logic**:
```javascript
// Case-insensitive substring matching across:
- record.name
- record.plotId
- record.dateOfBirth
- record.dateOfDeath
```

**Flow**:
1. User types in search box → handleSearch()
2. Query lowercased and filtered
3. filteredRecords updated
4. Results re-rendered instantly

---

## Data Layer

### 📊 mockData.js
**Purpose**: Sample burial records for demonstration

**Structure**:
```javascript
export const mockBurialRecords = [
  {
    id: number,              // Unique identifier
    name: string,            // Full name of deceased
    dateOfBirth: string,     // YYYY-MM-DD format
    dateOfDeath: string,     // YYYY-MM-DD format
    plotId: string,          // Plot identifier (e.g., "A-101")
    location: {              // GPS coordinates
      lat: number,
      lng: number
    }
  },
  // ... 8 total records
];
```

**Usage**:
- Imported by SearchRecords.jsx
- Could be expanded for Map component integration
- Easy to add more records

---

## Styling Architecture

### 🎨 Tailwind CSS Approach

**Configuration** (`tailwind.config.js`):
- Custom fadeIn animation
- Content paths for purging
- Default Tailwind theme

**Global Styles** (`index.css`):
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

**Component Styling**:
- All styling done with Tailwind utility classes
- No separate CSS files per component
- Responsive breakpoints: sm, md, lg
- Hover states for interactivity
- Transition effects for smooth UX

**Color Palette**:
- Blue: Primary actions and highlights
- Gray: Text and borders
- Red: Delete/danger actions
- Green: Success states
- Amber: Warnings and instructions
- Purple: Accent color

---

## Build & Development Tools

### ⚡ Vite Configuration
- Fast HMR (Hot Module Replacement)
- React plugin for JSX support
- Development server on port 5173
- Production builds to `dist/`

### 📦 Dependencies

**Production**:
- `react` (19.1.1) - UI framework
- `react-dom` (19.1.1) - React DOM rendering
- `leaflet` (1.9.4) - Mapping library
- `react-leaflet` (5.0.0) - React wrapper for Leaflet

**Development**:
- `vite` (7.1.7) - Build tool
- `tailwindcss` (4.1.14) - CSS framework
- `postcss` & `autoprefixer` - CSS processing
- `eslint` - Code linting

---

## Data Flow

### Upload Flow
```
User selects file
    ↓
FileReader reads image
    ↓
Image displayed (base64)
    ↓
simulateOCR() called
    ↓
2 second delay (processing animation)
    ↓
Mock text displayed
```

### Map Flow
```
User clicks map
    ↓
Coordinates captured
    ↓
Form displayed
    ↓
User enters plot name
    ↓
Marker object created
    ↓
Added to markers array
    ↓
Map and sidebar updated
```

### Search Flow
```
User types in search box
    ↓
Query string updated (lowercase)
    ↓
Filter function runs on mockBurialRecords
    ↓
Filtered array updates state
    ↓
Components re-render with results
```

---

## State Management

### Current Approach
- **Local component state** using React useState
- No global state management (Redux, Context)
- Simple and sufficient for MVP

### Why This Works
- Components are independent
- No data sharing needed between components
- Small app scope
- Easy to understand and maintain

### Future Considerations
For production, consider:
- **Context API**: For user authentication state
- **Redux/Zustand**: For complex cemetery data
- **React Query**: For server state management
- **Local Storage**: For persistence between sessions

---

## Performance Considerations

### Current Optimizations
- ✅ Minimal dependencies
- ✅ No unnecessary re-renders
- ✅ Efficient filtering algorithm
- ✅ Lazy component loading (via tab system)
- ✅ Optimized Tailwind CSS (purged unused classes)

### Future Optimizations
- React.memo for components
- useMemo for expensive calculations
- Virtual scrolling for large record lists
- Image optimization and lazy loading
- Code splitting by route
- Service worker for offline support

---

## Extension Points

### Easy to Add
1. **More Tabs**: Add new tab to App.jsx and create component
2. **More Mock Data**: Extend mockData.js array
3. **New Fields**: Add to burial record structure
4. **Styling Changes**: Modify Tailwind classes

### Moderate Complexity
1. **Export to CSV**: Add download functionality
2. **Print Reports**: Add print-friendly views
3. **Photo Gallery**: Add image storage to records
4. **Map Sections**: Add zone/section organization

### Requires Backend
1. **User Authentication**: Need auth service
2. **Data Persistence**: Need database
3. **Real OCR**: Need OCR API integration
4. **Multi-cemetery**: Need data separation

---

## Best Practices Used

### ✅ React Best Practices
- Functional components with hooks
- Proper key props in lists
- Controlled form inputs
- Event handler naming (handle*)
- Component composition

### ✅ Code Organization
- Separate concerns (components, data)
- Single responsibility per component
- Reusable where possible
- Clear naming conventions

### ✅ User Experience
- Loading states
- Empty states
- Error prevention
- Visual feedback
- Intuitive navigation

### ✅ Performance
- Minimal re-renders
- Efficient filtering
- No memory leaks
- Proper cleanup

---

## Testing Strategy (Future)

### Unit Tests
- Component rendering
- Search filtering logic
- Date formatting functions
- Form validation

### Integration Tests
- Upload → Display flow
- Map → Marker creation flow
- Search → Results flow

### E2E Tests
- Complete user journeys
- Cross-browser testing
- Mobile responsiveness

---

## Deployment Considerations

### Build for Production
```bash
npm run build
```

### Deploy To
- **Vercel**: `vercel deploy`
- **Netlify**: Drag & drop `dist/` folder
- **GitHub Pages**: Use gh-pages package
- **AWS S3**: Upload `dist/` to bucket

### Environment Variables (Future)
For production with backend:
```
VITE_API_URL=your-api-url
VITE_OCR_API_KEY=your-ocr-key
VITE_MAPS_API_KEY=your-maps-key (if switching to Google Maps)
```

---

## Learning Resources

### To Understand This Codebase
1. React Hooks: `useState` documentation
2. Leaflet.js: Interactive maps tutorial
3. Tailwind CSS: Utility-first CSS concepts
4. Vite: Build tool basics

### To Extend This Project
1. React Router: For multi-page navigation
2. React Hook Form: For complex forms
3. React Query: For server state
4. TypeScript: For type safety

---

**This architecture is designed to be:**
- ✨ Simple and understandable
- 🚀 Fast to develop with
- 📱 Easy to extend
- 🎯 Production-ready with backend integration

---

**Questions about the architecture?** Check the inline code comments or review individual component files!


