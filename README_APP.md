# World Location App

A modern, responsive React + Vite application for discovering location-based information with real-time data fetching.

## Features Implemented

### 1. **Responsive Card-Based UI** ✅

- Clean, modern card layout with Tailwind CSS
- Fully responsive design (mobile-first approach)
- Grid layout: 1 column on mobile, 2 columns on desktop
- Smooth transitions and hover effects
- Centered layout with max-width container

### 2. **Get Coordinates Card** ✅

- Uses `navigator.geolocation.getCurrentPosition` API
- Displays latitude and longitude with 6 decimal precision
- "Copy Coordinates" button with `navigator.clipboard.writeText`
- Visual feedback showing "Copied!" message
- Loading spinner during geolocation request
- Error handling with descriptive messages
- Blue button for visual distinction

### 3. **Get Address Card** ✅

- Geolocation integration with reverse geocoding
- OpenStreetMap Nominatim API integration
- Displays formatted address (street, city, state, country)
- "Copy Address" button with success feedback
- Loading and error states
- Purple button styling

### 4. **Country Time Zone Card** ✅

- country-list npm package integration
- Dropdown with all 250+ countries populated
- TimeAPI integration (uses worldtimeapi.org as fallback)
- Displays:
  - Selected country name
  - Timezone information
  - UTC offset
  - Current time (24-hour format)
  - Current date (formatted with day name)
- Loading spinner during API requests
- Error handling with user-friendly messages
- Multiple colored information boxes

### 5. **Map Preview Card** ✅

- Geolocation-based map display
- OpenStreetMap iframe embed
- Centered map on retrieved coordinates
- Displays coordinates below map
- Red button for action distinction
- Responsive map container (height: 24rem / 384px)

### 6. **Dark Mode Toggle** ✅

- Persistent dark/light theme toggle
- localStorage integration for preference saving
- Smooth color transitions
- Separate styling for light and dark modes:
  - Light mode: White cards on light gray background
  - Dark mode: Dark gray cards on darker background
- Icon changes based on current theme (sun/moon)
- Button in sticky header for easy access

### 7. **UI/UX Features** ✅

- **Loading Spinners**: Animated SVG spinner with opacity effects
- **Error Messages**: Red/pink boxes with clear error text
- **Success Feedback**: Green boxes showing "✓ Copied!" messages
- **Color-Coded Buttons**:
  - Blue: Get Coordinates
  - Purple: Get Address
  - Indigo: Country selection
  - Red: Map preview
  - Green: Copy buttons
- **Typography**: Clean hierarchy with bold headings
- **Spacing**: Consistent padding and margins
- **Shadows**: Subtle shadows on cards for depth
- **Hover Effects**: Button state changes with color transitions

### 8. **Modern React Practices** ✅

- React 19.2.6 with React DOM 19.2.6
- Functional components only
- React Hooks: `useState` and `useEffect`
- Proper component composition and separation
- Component structure:
  ```
  src/
  ├── App.jsx (main component with dark mode)
  ├── components/
  │   ├── CoordinatesCard.jsx
  │   ├── AddressCard.jsx
  │   ├── CountryTimeCard.jsx
  │   └── MapPreview.jsx
  ├── main.jsx
  ├── App.css
  └── index.css
  ```

## Tech Stack

- **React**: 19.2.6
- **Vite**: 8.0.12
- **Tailwind CSS**: 4.3.0
- **country-list**: 2.4.1
- **JavaScript**: ES6+

## APIs Used

1. **Geolocation API**: Native browser API
   - `navigator.geolocation.getCurrentPosition()`

2. **Clipboard API**: Native browser API
   - `navigator.clipboard.writeText()`

3. **OpenStreetMap Nominatim**: Reverse geocoding
   - Endpoint: `https://nominatim.openstreetmap.org/reverse`

4. **WorldTimeAPI**: Timezone and time information
   - Endpoints:
     - `https://worldtimeapi.org/api/timezone`
     - `https://worldtimeapi.org/api/timezone/{timezone}`

5. **OpenStreetMap**: Map embed
   - Endpoint: `https://www.openstreetmap.org/export/embed.html`

## Design Details

### Colors & Styling

- **Primary Blue**: `#3b82f6` (Get Coordinates)
- **Purple**: `#a855f7` (Get Address)
- **Indigo**: `#6366f1` (Time Zone)
- **Red**: `#ef4444` (Map)
- **Green**: `#22c55e` (Copy buttons)
- **Dark Mode Background**: `#111827` (gray-900)
- **Light Mode Background**: `#f9fafb` (gray-50)
- **Cards**: White (light) / Gray-800 (dark)

### Responsive Breakpoints

- Mobile: 1 column layout
- Desktop (lg): 2 column layout
- Max width: 80rem (1280px)

### Typography

- **Headings**: Bold, 2xl size
- **Labels**: Small gray text, 0.875rem
- **Content**: Regular weight, proper line height
- **Monospace**: Font-mono for coordinates display

## Running the Application

```bash
# Install dependencies (already installed)
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm preview
```

## Browser Compatibility

- Modern browsers with support for:
  - ES6+
  - Geolocation API
  - Clipboard API
  - Fetch API
  - LocalStorage
  - CSS Grid and Flexbox

## File Structure

```
world-location-app/
├── src/
│   ├── components/
│   │   ├── CoordinatesCard.jsx      (Geolocation + copy)
│   │   ├── AddressCard.jsx          (Reverse geocoding)
│   │   ├── CountryTimeCard.jsx      (Timezone API)
│   │   └── MapPreview.jsx           (Map embed)
│   ├── App.jsx                      (Main app + dark mode)
│   ├── App.css                      (Empty - Tailwind only)
│   ├── index.css                    (Tailwind imports)
│   └── main.jsx                     (React entry point)
├── public/                          (Static assets)
├── index.html                       (HTML template)
├── package.json                     (Dependencies)
├── vite.config.js                   (Vite configuration)
└── eslint.config.js                 (ESLint configuration)
```

## Key Implementation Notes

1. **Dark Mode**: Uses `localStorage` to persist user preference and `document.documentElement.classList` to toggle the dark class
2. **Error Handling**: Each component has try-catch blocks and displays user-friendly error messages
3. **Loading States**: Spinner components with opacity animations for visual feedback
4. **Copy Feedback**: 2-second timeout for success messages
5. **API Calls**: Used `fetch` API with proper error handling
6. **Responsive Design**: Tailwind's responsive utilities for mobile-first design

## Future Enhancements

- Add route history/favorites
- Weather integration
- Multiple map provider options
- Address search functionality
- Timezone converter
- Batch location lookup
- PWA capabilities

## Notes

- All APIs are public and free to use
- Some APIs may have rate limiting
- Geolocation requires HTTPS in production
- Browser must allow geolocation permission
- Map preview updates on new coordinates

---

Built with ❤️ using React, Vite, and Tailwind CSS
