# AgentKit Features Documentation

## 📄 Upload & OCR Simulation

### Overview
The Upload & OCR component allows users to upload images of old burial records and simulates text extraction using Optical Character Recognition (OCR).

### Features
- **Drag & Drop Interface**: Modern file upload interface with visual feedback
- **Image Preview**: Displays the uploaded document image in full quality
- **Simulated OCR Processing**: 2-second delay with loading animation to simulate real OCR processing
- **Formatted Text Output**: Extracted text displayed in a formatted, readable container
- **Supported Formats**: PNG, JPG, PDF files up to 10MB

### Use Cases
- Digitizing handwritten burial records
- Converting scanned cemetery documents
- Extracting information from old paper records
- Creating searchable digital archives

### Technical Details
- Uses FileReader API for image preview
- Mock extracted text includes typical burial record fields:
  - Name
  - Date of Birth
  - Date of Death
  - Plot Location
  - Next of Kin
  - Burial Date
  - Additional Notes

### Future Enhancements
- Real OCR integration (Tesseract.js or cloud APIs)
- Multi-language support
- Batch processing for multiple documents
- Automatic field extraction and parsing
- Quality validation and error correction

---

## 🗺️ Interactive Grave Plot Mapping

### Overview
The Grave Plot Mapping component provides an interactive map where users can mark grave locations with GPS coordinates.

### Features
- **Interactive Map**: Built with Leaflet.js using OpenStreetMap tiles
- **Click-to-Add Markers**: Click anywhere on the map to place a grave plot marker
- **GPS Coordinates**: Automatically captures and displays latitude/longitude
- **Plot Metadata**: Add names and IDs to each plot
- **Marker Management**: View all markers in a sidebar with delete functionality
- **Marker Popups**: Click markers to view plot information
- **Zoom Controls**: Standard map zoom and pan functionality
- **Real-time Updates**: Markers appear instantly on the map

### Use Cases
- Mapping existing grave locations in a cemetery
- Planning new plot locations
- Creating digital cemetery layouts
- Documenting GPS coordinates for each grave
- Generating cemetery maps for visitors

### Technical Details
- Uses Leaflet.js 1.9.4 and React-Leaflet 5.0
- OpenStreetMap tiles (no API key required)
- Default center: New York City (customizable)
- Markers stored in local state
- Each marker includes:
  - Unique ID
  - GPS coordinates (lat/lng)
  - Plot name
  - Plot ID
  - Formatted coordinate string

### Map Controls
- **Zoom**: Use +/- buttons or scroll wheel
- **Pan**: Click and drag to move around
- **Add Marker**: Single click anywhere on the map
- **View Details**: Click on any existing marker
- **Delete Marker**: Use trash icon in sidebar

### Future Enhancements
- Export map as image or PDF
- Import existing plot data from CSV
- Section/zone organization
- Plot availability status (occupied/available)
- Plot size and shape customization
- Satellite view option
- Distance measurements
- Cemetery boundary drawing

---

## 🔍 Search Burial Records

### Overview
The Search Records component provides instant search functionality across all burial records in the system.

### Features
- **Real-time Search**: Results update as you type
- **Multi-field Search**: Searches across name, plot ID, and dates
- **Card-based Layout**: Clean, readable result cards
- **Result Count**: Shows number of matching records
- **Formatted Dates**: User-friendly date display
- **Empty State**: Helpful message when no results found
- **Badge Display**: Visual plot ID badges for quick identification

### Search Fields
- **Name**: Full text search across deceased names
- **Plot ID**: Search by plot identifiers (e.g., "A-101", "B-204")
- **Date of Birth**: Search by birth date (YYYY-MM-DD format)
- **Date of Death**: Search by death date

### Mock Data Included
8 sample burial records with:
- John Smith (1920-1995) - Plot A-101
- Mary Johnson (1935-2010) - Plot B-204
- Robert Williams (1942-2018) - Plot C-315
- Elizabeth Brown (1928-2008) - Plot A-203
- James Davis (1945-2015) - Plot D-412
- Patricia Miller (1950-2020) - Plot B-308
- Michael Wilson (1938-2012) - Plot C-219
- Linda Moore (1955-2021) - Plot A-405

### Use Cases
- Finding specific burial records quickly
- Locating plot information by name
- Searching by date range
- Cross-referencing plot IDs
- Family research and genealogy

### Technical Details
- Case-insensitive search
- Substring matching
- Filters on every keystroke
- Highlights key information
- Responsive design for all screen sizes

### Search Tips
- Type partial names to see all matches
- Use plot IDs for exact location lookup
- Search dates in YYYY-MM-DD format
- Clear search to see all records

### Future Enhancements
- Advanced filters (date range, plot section)
- Sort options (alphabetical, by date, by plot)
- Export search results
- Save favorite searches
- Fuzzy matching for misspellings
- QR code generation for graves
- Photo gallery integration
- Family connections and relationships
- Notes and additional documentation

---

## 🎨 User Interface & Design

### Design Principles
- **Clean & Modern**: Contemporary design suitable for professional use
- **Intuitive Navigation**: Tab-based navigation for easy access
- **Responsive Layout**: Works on desktop, tablet, and mobile
- **Visual Hierarchy**: Clear section separation and information organization
- **Accessibility**: Semantic HTML and proper ARIA labels

### Color Scheme
- **Primary**: Blue (#3B82F6) - Trust and reliability
- **Secondary**: Purple (#9333EA) - Modern and sophisticated
- **Neutral**: Gray scale for text and backgrounds
- **Success**: Green for positive actions
- **Warning**: Amber for instructions
- **Danger**: Red for delete actions

### Typography
- **Headings**: Bold, clear hierarchy
- **Body Text**: System fonts for readability
- **Monospace**: For coordinates and technical data

### Components
- Cards with shadow and border
- Rounded corners for modern feel
- Hover effects for interactivity
- Loading animations for feedback
- Icons for visual clarity

### Responsive Breakpoints
- **Mobile**: < 768px (single column)
- **Tablet**: 768px - 1024px (adaptive layout)
- **Desktop**: > 1024px (multi-column layout)

---

## 🚀 Performance & Optimization

### Current Implementation
- **Fast Load Times**: Minimal dependencies
- **Instant Search**: No API calls, local filtering
- **Smooth Animations**: CSS-based transitions
- **Lazy Loading**: Components load on demand
- **Optimized Images**: User uploads only

### Best Practices
- React best practices with hooks
- Component modularity for maintainability
- Tailwind CSS for minimal CSS bundle
- Vite for fast development and builds

---

## 📊 Use Case Scenarios

### Scenario 1: New Cemetery Digitization
1. Start with Upload & OCR to digitize existing paper records
2. Use Plot Mapping to mark all grave locations
3. Use Search to quickly find any record for cemetery visitors

### Scenario 2: Visitor Assistance
1. Visitor asks for location of relative
2. Staff uses Search to find the burial record
3. Check Plot Mapping to show exact location
4. Provide GPS coordinates if needed

### Scenario 3: Cemetery Management
1. Upload new burial records as they're created
2. Add plot markers for new burials
3. Maintain searchable database
4. Generate reports and maps

---

## 🔐 Data & Privacy (Production Notes)

This MVP prototype stores all data locally. For production:

- Implement secure backend storage
- Add user authentication
- Encrypt sensitive data
- Comply with privacy regulations
- Regular backups
- Audit logging
- Access controls
- GDPR compliance

---

## 💬 Support & Feedback

This is an MVP prototype for partner demonstration. For feedback or questions about implementing these features in a production environment, please contact the development team.


