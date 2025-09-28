# Google Maps Setup Guide

## Issue
The Maps screen shows "page didn't load google maps correctly" because the Google Maps API key is not configured.

## Solution

### Step 1: Get Google Maps API Key
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable the **Maps JavaScript API**
4. Go to **Credentials** → **Create Credentials** → **API Key**
5. Copy your API key

### Step 2: Configure API Key in App
1. Open `src/screens/MapsScreen.tsx`
2. Find line 162 in the `generateMapHtml` function
3. Replace `YOUR_GOOGLE_MAPS_API_KEY` with your actual API key:

```javascript
<script async defer src="https://maps.googleapis.com/maps/api/js?key=YOUR_ACTUAL_API_KEY_HERE&callback=initMap"></script>
```

### Step 3: Restart the App
```bash
npx expo start --clear
```

## Current Status
- ✅ **Placeholder Map**: Shows location info and nearby places
- ✅ **Dark Theme**: Matches app's design system
- ⚠️ **Google Maps**: Requires API key for full functionality

## Alternative: Use Placeholder Map
The app currently shows a styled placeholder map with:
- Current location coordinates
- List of nearby locations
- Instructions for Google Maps setup
- Dark theme styling

This works without an API key and provides basic map functionality.