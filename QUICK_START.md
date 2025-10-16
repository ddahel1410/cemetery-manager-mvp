# 🚀 Quick Start Guide - AgentKit Cemetery Manager

## Get Up and Running in 3 Minutes

### Step 1: Install Dependencies (1 minute)
```bash
cd "Cem Management Saas"
npm install
```

### Step 2: Start Development Server (30 seconds)
```bash
npm run dev
```

You should see output like:
```
  VITE v7.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

### Step 3: Open in Browser
Click the link or open `http://localhost:5173` in your browser.

---

## 📱 Quick Demo Walkthrough

### Test Upload & OCR (Tab 1)
1. Click on "Upload & OCR" tab
2. Click the upload area or drag an image
3. Wait 2 seconds for simulated OCR processing
4. See extracted text appear on the right

**Tip**: Use any image file - the OCR is simulated with mock data

### Test Plot Mapping (Tab 2)
1. Click on "Plot Mapping" tab
2. Click anywhere on the map
3. Enter a plot name (e.g., "Smith Family Plot")
4. Click "Add Marker"
5. See your marker appear on the map and in the sidebar
6. Click the marker to see details
7. Try adding more markers!

**Tip**: You can zoom and pan the map like Google Maps

### Test Search (Tab 3)
1. Click on "Search Records" tab
2. Type a name in the search box (try "John" or "Mary")
3. See results filter in real-time
4. Try searching by plot ID (e.g., "A-101")
5. Clear search to see all 8 mock records

**Tip**: Search works across names, dates, and plot IDs

---

## 🎯 Key Features at a Glance

| Feature | What It Does | Try This |
|---------|-------------|----------|
| **Upload & OCR** | Digitize old burial records | Upload any image file |
| **Plot Mapping** | Mark grave locations with GPS | Click the map to add markers |
| **Search** | Find burial records instantly | Type "Smith" to search |

---

## ⚡ Common Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

---

## 🔧 Troubleshooting

### Port Already in Use?
If port 5173 is busy, Vite will automatically use the next available port. Check the terminal output for the correct URL.

### Map Not Loading?
Make sure you have internet connection - the map tiles are loaded from OpenStreetMap servers.

### Blank Screen?
1. Check browser console for errors (F12)
2. Make sure all dependencies installed: `npm install`
3. Try clearing browser cache

---

## 📸 What You Should See

### Main Interface
- Clean header with "AgentKit Cemetery Manager" title
- Three navigation tabs (Upload, Plot Mapping, Search)
- Gradient background (blue to purple)
- Professional footer

### Upload Tab
- Large upload area with dashed border
- Upload icon and instructions
- After upload: Image preview on left, extracted text on right

### Map Tab
- Interactive OpenStreetMap
- Sidebar showing all markers
- Instructions panel at bottom
- Click map → enter name → add marker

### Search Tab
- Search bar with magnifying glass icon
- 8 pre-loaded burial records in cards
- Real-time filtering as you type
- Result count at bottom

---

## 🎨 Customization Quick Tips

### Change Map Starting Location
Edit `src/components/GraveMap.jsx` line 32:
```javascript
const defaultCenter = [40.7128, -74.0060]; // NYC
// Change to your coordinates
```

### Add More Mock Data
Edit `src/data/mockData.js` and add records to the array:
```javascript
{
  id: 9,
  name: "Your Name",
  dateOfBirth: "1990-01-01",
  dateOfDeath: "2024-01-01",
  plotId: "Z-999",
  location: { lat: 40.7128, lng: -74.0060 }
}
```

### Change Theme Colors
Edit `tailwind.config.js` to customize colors, or modify component files directly.

---

## 📝 Next Steps

1. ✅ Get the app running
2. ✅ Test all three features
3. 📖 Read `FEATURES.md` for detailed documentation
4. 🎨 Customize to your needs
5. 💼 Present to your partner!

---

## 💡 Pro Tips

- **Development Speed**: Changes hot-reload automatically (save and refresh)
- **Mobile Testing**: Open on your phone using the Network URL shown in terminal
- **Clean Start**: Delete `node_modules` and run `npm install` if issues occur
- **Modern Browser**: Use Chrome, Firefox, Safari, or Edge for best experience

---

## 🆘 Need Help?

1. Check `README.md` for full documentation
2. Check `FEATURES.md` for feature details
3. Review the code comments in `src/` files
4. Check browser console for error messages

---

**You're all set! Enjoy building with AgentKit Cemetery Manager!** 🎉

**Time to completion**: ~3 minutes  
**Difficulty**: Beginner-friendly  
**Requirements**: Node.js, npm, internet connection


