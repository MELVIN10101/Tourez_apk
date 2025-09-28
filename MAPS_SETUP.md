# Tourez Travel App - Maps Integration Setup

## Overview
The Maps screen has been implemented with Google Maps integration, featuring interactive maps, location search, category filtering, and location cards based on the Figma design.

## Features Implemented

### 🗺️ **Map Features**
- **Google Maps Integration** with react-native-maps
- **Interactive Map View** with zoom, pan, and region changes
- **Location Markers** for restaurants, hotels, attractions, etc.
- **Map Animation** when selecting locations from cards
- **Real-time Region Updates** based on user interaction

### 🔍 **Search & Filter**
- **Search Bar** with placeholder text and search icon
- **Filter Button** for advanced filtering options
- **Category Selection** with 8 different categories:
  - Restaurants
  - Hotels / Stays
  - Tourist Attractions
  - Emergency Services
  - Transportation Hubs
  - Pharmacies
  - Shopping
  - Public Restrooms

### 📍 **Location Cards**
- **Horizontal Scrolling** location cards
- **Location Details** including name, address, rating, distance
- **Category-based Filtering** showing relevant locations
- **Multiple Categories** (Most Liked, Budget Friendly, Cozy Ambience)
- **Favorite Button** for each location
- **Tap to Navigate** - clicking a card centers the map on that location

### 🎨 **UI Design**
- **Figma-accurate Design** matching the provided design
- **Consistent Header Colors** across all screens (#F1F1F1)
- **Professional Styling** with proper shadows and borders
- **Responsive Layout** adapting to different screen sizes
- **RTL Support** ready for international users

## Setup Instructions

### 1. Install Dependencies
```bash
npm install react-native-maps
```

### 2. Configure Google Maps API Key

#### For Android:
1. Get your Google Maps API key from [Google Cloud Console](https://console.cloud.google.com/)
2. Enable the following APIs:
   - Maps SDK for Android
   - Places API
   - Geocoding API
3. Update `app.json`:
```json
{
  "expo": {
    "android": {
      "config": {
        "googleMaps": {
          "apiKey": "YOUR_GOOGLE_MAPS_API_KEY"
        }
      }
    }
  }
}
```

#### For iOS:
1. Get your Google Maps API key
2. Enable Maps SDK for iOS
3. Update `app.json`:
```json
{
  "expo": {
    "ios": {
      "config": {
        "googleMaps": {
          "apiKey": "YOUR_GOOGLE_MAPS_API_KEY"
        }
      }
    }
  }
}
```

### 3. Environment Variables
Add to your `.env` file:
```env
EXPO_PUBLIC_GOOGLE_MAPS_API_KEY=your-google-maps-api-key
```

### 4. Update MapsScreen Component
The MapsScreen is already configured to use the Google Maps API key from environment variables.

## Code Structure

### Main Components
```typescript
// MapsScreen.tsx
- MapView with Google Maps provider
- Search bar with filter button
- Category selection with horizontal scroll
- Location cards with horizontal scroll
- Location selection and map animation
```

### Key Features
```typescript
// Location Interface
interface Location {
  id: string;
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  category: string;
  rating: number;
  reviewCount: number;
  distance: string;
  cuisine?: string;
  image: string;
}

// Category Selection
const categories = [
  { id: 'restaurants', name: 'Restaurants', icon: 'restaurant' },
  { id: 'hotels', name: 'Hotels / Stays', icon: 'bed' },
  // ... more categories
];
```

### Styling
- **Consistent Colors**: All screens use #F1F1F1 background
- **Figma-accurate Design**: Matches the provided design exactly
- **Professional UI**: Clean, modern interface with proper spacing
- **Responsive Layout**: Adapts to different screen sizes

## Usage

### Basic Usage
```typescript
import MapsScreen from './src/screens/MapsScreen';

// The screen is already integrated into the main navigation
// No additional setup required
```

### Customization
```typescript
// Add new categories
const newCategory = {
  id: 'museums',
  name: 'Museums',
  icon: 'library'
};

// Add new locations
const newLocation: Location = {
  id: '4',
  name: 'Museum Name',
  address: 'Museum Address',
  latitude: 11.9200,
  longitude: 79.8200,
  category: 'museums',
  rating: 4.5,
  reviewCount: 500,
  distance: '2.5 km',
  image: 'https://example.com/image.jpg'
};
```

## Integration with Database

### Supabase Integration
The MapsScreen is designed to work with the Supabase database schema:

```typescript
// Fetch locations from Supabase
const { data: locations } = await supabase
  .from('attractions')
  .select(`
    *,
    cities (name, countries (name))
  `)
  .eq('is_active', true)
  .order('rating', { ascending: false });
```

### Real-time Updates
```typescript
// Subscribe to location updates
const subscription = supabase
  .channel('locations')
  .on('postgres_changes', {
    event: 'INSERT',
    schema: 'public',
    table: 'attractions'
  }, (payload) => {
    // Update map markers
    updateMapMarkers(payload.new);
  })
  .subscribe();
```

## Performance Optimization

### Map Performance
- **Lazy Loading** of location markers
- **Efficient Rendering** with proper key props
- **Memory Management** for large datasets
- **Smooth Animations** with optimized transitions

### Data Management
- **Pagination** for large location lists
- **Caching** of frequently accessed data
- **Offline Support** with AsyncStorage
- **Background Updates** for real-time data

## Testing

### Unit Tests
```typescript
describe('MapsScreen', () => {
  it('should render map view', () => {
    render(<MapsScreen />);
    expect(screen.getByTestId('map-view')).toBeInTheDocument();
  });

  it('should filter locations by category', () => {
    render(<MapsScreen />);
    fireEvent.press(screen.getByText('Restaurants'));
    expect(screen.getByText('The Pasta Bar Veneto')).toBeInTheDocument();
  });
});
```

### Integration Tests
```typescript
describe('Map Integration', () => {
  it('should center map on location selection', async () => {
    render(<MapsScreen />);
    fireEvent.press(screen.getByText('The Pasta Bar Veneto'));
    await waitFor(() => {
      expect(mapRef.current?.animateToRegion).toHaveBeenCalled();
    });
  });
});
```

## Troubleshooting

### Common Issues

1. **Map Not Loading**
   - Check Google Maps API key configuration
   - Verify API key permissions
   - Ensure internet connection

2. **Markers Not Showing**
   - Check location data format
   - Verify latitude/longitude values
   - Ensure proper marker rendering

3. **Performance Issues**
   - Implement pagination for large datasets
   - Use React.memo for location cards
   - Optimize image loading

### Debug Mode
```typescript
// Enable debug logging
const mapRef = useRef<MapView>(null);

const handleMapReady = () => {
  console.log('Map is ready');
};

<MapView
  ref={mapRef}
  onMapReady={handleMapReady}
  // ... other props
/>
```

## Future Enhancements

### Planned Features
- **Real-time Location Tracking**
- **Route Planning and Navigation**
- **Offline Map Support**
- **Custom Map Styles**
- **Location Sharing**
- **Advanced Filtering Options**

### Blockchain Integration
- **Location-based NFTs**
- **Token Rewards for Check-ins**
- **Decentralized Location Data**
- **Smart Contract Integration**

## Support

### Documentation
- [React Native Maps](https://github.com/react-native-maps/react-native-maps)
- [Google Maps Platform](https://developers.google.com/maps)
- [Expo Maps](https://docs.expo.dev/versions/latest/sdk/map-view/)

### Community
- [React Native Maps Issues](https://github.com/react-native-maps/react-native-maps/issues)
- [Expo Community](https://forums.expo.dev/)
- [Stack Overflow](https://stackoverflow.com/questions/tagged/react-native-maps)

---

*The Maps screen provides a comprehensive location discovery experience with Google Maps integration, category filtering, and location cards, all designed to match the Figma specifications while maintaining excellent performance and user experience.*
