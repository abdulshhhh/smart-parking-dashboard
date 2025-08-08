# Smart Parking Dashboard

A modern, real-time parking management dashboard built with React.js, Material UI, and Chart.js. Features a theatre-seat style parking layout, live analytics, and responsive design.

## 🚀 Features

- **Theatre-Seat Style Layout**: Interactive parking slots with color-coded status
- **Real-time Updates**: Simulated live data updates every 5 seconds
- **Analytics Dashboard**: Chart.js powered occupancy trends and statistics
- **Live Video Feed**: Mock camera feed for parking area monitoring
- **Dark/Light Theme**: Toggle between themes with smooth transitions
- **Responsive Design**: Mobile-friendly interface with adaptive layouts
- **Accessibility**: ARIA labels, keyboard navigation, and screen reader support

## 🛠️ Tech Stack

- **React 19** - Modern React with hooks
- **Vite** - Fast build tool and dev server
- **Material UI (MUI)** - Professional UI components
- **Chart.js + react-chartjs-2** - Interactive charts and analytics
- **React Router** - Client-side routing
- **CSS3** - Custom styling with animations

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd smart-parking-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

## 🎯 Demo Guide

### Landing Page Demo
1. **View Statistics**: Observe the real-time stat cards showing total, occupied, vacant, and reserved slots
2. **Interactive Slots**: Click on any parking slot to see detailed information
3. **Real-time Updates**: Watch slots change status every 5 seconds (green = available, red = occupied, yellow = reserved)
4. **Responsive Design**: Resize browser window to see adaptive layout

### Analytics Page Demo
1. **Navigate**: Click "Analytics" in the navbar
2. **Video Feed**: View the mock live camera feed
3. **Chart Interaction**: Use time window controls (5m, 15m, 1h) to see different data ranges
4. **Live Updates**: Observe chart data updating every 5 seconds
5. **Theme Toggle**: Click the theme icon in navbar to switch between light/dark modes

## 🔧 Backend Integration

The dashboard is designed for easy backend integration. To replace mock data with real API:

### 1. Update Data Source
Replace the mock data import in components:

```javascript
// Current (mock)
import { mockSlots, getSlotStats } from '../data/mockSlots';

// Replace with API calls
const fetchSlots = async () => {
  const response = await fetch('/api/parking-slots');
  return response.json();
};
```

### 2. API Endpoints Required
Your backend should provide:

```javascript
// GET /api/parking-slots
{
  "slots": [
    {
      "id": "A1",
      "status": "empty|occupied|reserved",
      "lastUpdated": "2024-01-01T12:00:00Z"
    }
  ]
}

// GET /api/analytics/occupancy?timeWindow=1h
{
  "labels": ["12:00", "12:05", "12:10"],
  "data": [25, 30, 28]
}
```

### 3. Real-time Updates
For live updates, implement WebSocket or Server-Sent Events:

```javascript
// WebSocket example
const ws = new WebSocket('ws://your-api/parking-updates');
ws.onmessage = (event) => {
  const update = JSON.parse(event.data);
  // Update local state
};
```

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navbar.jsx      # Navigation and theme toggle
│   ├── StatCard.jsx    # Statistics display cards
│   ├── SlotIcon.jsx    # Individual parking slot
│   ├── OccupancyChart.jsx # Chart.js analytics
│   └── VideoPlayer.jsx # Mock video feed
├── pages/              # Page components
│   ├── Landing.jsx     # Main parking layout
│   └── Analytics.jsx   # Analytics dashboard
├── data/               # Data management
│   └── mockSlots.js    # Mock data and utilities
├── styles/             # Global styles
│   └── globals.css     # CSS animations and responsive design
├── App.jsx             # Main app with routing
└── main.jsx           # React entry point
```

## 🎨 Customization

### Colors and Themes
Modify theme colors in `src/App.jsx`:

```javascript
const lightTheme = createTheme({
  palette: {
    primary: { main: '#your-color' },
    // ... other colors
  }
});
```

### Parking Layout
Adjust slot configuration in `src/data/mockSlots.js`:

```javascript
export const mockSlots = [
  { id: 'A1', status: 'empty', lastUpdated: new Date().toISOString() },
  // Add more slots as needed
];
```

### Chart Configuration
Customize charts in `src/components/OccupancyChart.jsx`:

```javascript
const options = {
  // Chart.js options
  scales: { /* ... */ },
  plugins: { /* ... */ }
};
```

## 🚀 Production Build

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Troubleshooting

### Common Issues

1. **Port already in use**
   ```bash
   npm run dev -- --port 3001
   ```

2. **Dependencies not installing**
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

3. **Chart not rendering**
   - Ensure Chart.js is properly registered
   - Check browser console for errors

### Performance Tips

- Use React.memo for expensive components
- Implement virtualization for large slot grids
- Optimize chart re-renders with useMemo
- Consider lazy loading for analytics page

## 📞 Support

For questions or issues, please open an issue on GitHub or contact the development team.
