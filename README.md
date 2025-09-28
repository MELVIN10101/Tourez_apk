# Tourez - Travel App

A React Native mobile application built with Expo, designed based on the Figma design for a comprehensive travel planning and booking platform.

## Features

- **Home Screen**: Complete travel planning interface with search functionality
- **Trip Planning Form**: Interactive form for planning trips with destination, dates, and group size
- **Top Tourist Spots**: Horizontal scrollable cards showcasing popular destinations
- **Trip Combos & Best Deals**: Special offers and package deals
- **Festive Highlights**: Seasonal travel events and celebrations
- **Holidays by Theme**: Categorized travel options (Family, Honeymoon, Luxe, etc.)
- **Weekend Getaways**: Quick escape destinations
- **Popular Picks**: Trending destinations
- **Custom Route Planning**: "Make Your Own Route" feature
- **AI Assistant**: Floating AI chat button for assistance
- **Bottom Navigation**: Easy access to Home, My Trip, Maps, Community, and Emergency

## Technology Stack

- React Native with Expo
- TypeScript
- React Navigation
- Expo Vector Icons
- Expo Linear Gradient
- EAS Build for APK generation

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI
- EAS CLI (for building APKs)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd TourezApp
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

### Building APK

#### Method 1: Using EAS Build (Recommended)

1. Install EAS CLI globally:
```bash
npm install -g eas-cli
```

2. Login to your Expo account:
```bash
eas login
```

3. Configure the project:
```bash
eas build:configure
```

4. Build APK for Android:
```bash
eas build --platform android --profile preview
```

This will generate a preview APK that can be installed on Android devices.

#### Method 2: Local Build (Advanced)

1. Install Expo CLI:
```bash
npm install -g @expo/cli
```

2. Build locally:
```bash
expo build:android
```

### Running the App

#### Development Mode
```bash
npm start
```

Then scan the QR code with Expo Go app on your mobile device.

#### Android Emulator
```bash
npm run android
```

#### iOS Simulator (macOS only)
```bash
npm run ios
```

## Project Structure

```
src/
├── screens/
│   ├── HomeScreen.tsx      # Main home screen with all features
│   ├── MyTripScreen.tsx    # Trip management screen
│   ├── MapsScreen.tsx      # Maps and navigation
│   ├── CommunityScreen.tsx # Community features
│   └── EmergencyScreen.tsx # Emergency contacts
├── components/             # Reusable components
├── types/                  # TypeScript type definitions
└── utils/                  # Utility functions
```

## Design Implementation

The app is built to match the provided Figma design with:
- RTL (Right-to-Left) layout support
- Responsive design for various screen sizes
- Modern UI components with proper spacing and typography
- Smooth scrolling and navigation
- Professional color scheme and gradients

## Key Components

### HomeScreen
- Search bar with filter options
- Trip planning form with input fields
- Multiple horizontal scrollable sections
- Tourist destination cards with ratings
- Festive highlights with overlay content
- Theme-based travel categories
- Popular picks with labels
- Custom route planning feature

### Navigation
- Bottom tab navigation with 5 main sections
- Custom icons for each tab
- Consistent styling across all screens

## Building for Production

1. Update version in `app.json`
2. Configure production build settings in `eas.json`
3. Run production build:
```bash
eas build --platform android --profile production
```

## Troubleshooting

### Common Issues

1. **Metro bundler issues**: Clear cache with `npx expo start --clear`
2. **Build failures**: Check EAS CLI version and update if needed
3. **Permission errors**: Ensure proper Android permissions in `app.json`

### Getting Help

- Check Expo documentation: https://docs.expo.dev/
- EAS Build documentation: https://docs.expo.dev/build/introduction/
- React Navigation: https://reactnavigation.org/

## License

This project is created for demonstration purposes based on the provided Figma design.
