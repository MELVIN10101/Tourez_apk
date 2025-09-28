import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';
import { Ionicons } from '@expo/vector-icons';
import FloatingAIButton from '../components/FloatingAIButton';

const { width, height } = Dimensions.get('window');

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

const MapsScreen = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('restaurants');
  const [mapRegion, setMapRegion] = useState({
    latitude: 11.9139,
    longitude: 79.8145,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  });
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);
  const webViewRef = useRef<WebView>(null);

  const categories = [
    { id: 'restaurants', name: 'Restaurants', icon: 'restaurant' },
    { id: 'hotels', name: 'Hotels / Stays', icon: 'bed' },
    { id: 'attractions', name: 'Tourist Attractions', icon: 'camera' },
    { id: 'emergency', name: 'Emergency Services', icon: 'medical' },
    { id: 'transport', name: 'Transportation Hubs', icon: 'train' },
    { id: 'pharmacy', name: 'Pharmacies', icon: 'medical' },
    { id: 'shopping', name: 'Shopping', icon: 'bag' },
    { id: 'restrooms', name: 'Public Restrooms', icon: 'man' },
  ];

  const sampleLocations: Location[] = [
    {
      id: '1',
      name: 'The Pasta Bar Veneto',
      address: 'Heritage Town, Puducherry',
      latitude: 11.9139,
      longitude: 79.8145,
      category: 'restaurants',
      rating: 4.2,
      reviewCount: 3800,
      distance: '1.4 km',
      cuisine: 'Italian',
      image: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=300&h=200&fit=crop',
    },
    {
      id: '2',
      name: 'Puducherry Beach',
      address: 'Rock Beach, Puducherry',
      latitude: 11.9200,
      longitude: 79.8200,
      category: 'attractions',
      rating: 4.5,
      reviewCount: 2100,
      distance: '0.8 km',
      image: 'https://images.unsplash.com/photo-1506905925346-14b1e0c0e906?w=300&h=200&fit=crop',
    },
    {
      id: '3',
      name: 'Hotel de Pondicherry',
      address: 'White Town, Puducherry',
      latitude: 11.9100,
      longitude: 79.8100,
      category: 'hotels',
      rating: 4.3,
      reviewCount: 1200,
      distance: '2.1 km',
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=300&h=200&fit=crop',
    },
  ];

  const filteredLocations = sampleLocations.filter(location => 
    location.category === selectedCategory
  );

  const handleCategorySelect = (categoryId: string) => {
    setSelectedCategory(categoryId);
  };

  const handleLocationPress = (location: Location) => {
    setSelectedLocation(location);
    const newRegion = {
      latitude: location.latitude,
      longitude: location.longitude,
      latitudeDelta: 0.01,
      longitudeDelta: 0.01,
    };
    setMapRegion(newRegion);
  };

  const generateMapHtml = (centerLat: number, centerLng: number, locations: Location[]) => {
    const locationList = locations.map(location => 
      `<div class="marker-item">📍 ${location.name} - ${location.category}</div>`
    ).join('');

    return `<!DOCTYPE html>
<html>
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    body { 
      margin: 0; 
      padding: 0; 
      font-family: Arial, sans-serif;
      background: #2D3250;
      color: #FFFFFF;
    }
    #map { 
      width: 100%; 
      height: 100vh; 
      background: #2D3250;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-direction: column;
    }
    .map-placeholder {
      text-align: center;
      padding: 20px;
    }
    .map-title {
      font-size: 24px;
      font-weight: bold;
      margin-bottom: 16px;
      color: #F9B17A;
    }
    .map-subtitle {
      font-size: 16px;
      margin-bottom: 20px;
      color: #F5F5DC;
    }
    .map-coords {
      font-size: 14px;
      color: #676F9D;
      margin-bottom: 20px;
    }
    .map-instructions {
      font-size: 12px;
      color: #999;
      max-width: 300px;
      line-height: 1.4;
    }
    .marker-list {
      margin-top: 20px;
      text-align: left;
    }
    .marker-item {
      padding: 8px 0;
      border-bottom: 1px solid #424769;
      color: #FFFFFF;
    }
  </style>
</head>
<body>
  <div id="map">
    <div class="map-placeholder">
      <div class="map-title">🗺️ Interactive Map</div>
      <div class="map-subtitle">Location: ${centerLat.toFixed(4)}, ${centerLng.toFixed(4)}</div>
      <div class="map-coords">Zoom Level: 15</div>
      
      <div class="map-instructions">
        <strong>To enable Google Maps:</strong><br>
        1. Get API key from Google Cloud Console<br>
        2. Replace placeholder in MapsScreen.tsx<br>
        3. Enable Maps JavaScript API
      </div>
      
      <div class="marker-list">
        <strong>Nearby Locations:</strong>
        ${locationList}
      </div>
    </div>
  </div>
</body>
</html>`;
  };

  return (
    <View style={styles.container}>
      {/* Map View */}
      <View style={styles.mapContainer}>
        <WebView
          ref={webViewRef}
          style={styles.map}
          source={{ html: generateMapHtml(mapRegion.latitude, mapRegion.longitude, filteredLocations) }}
          javaScriptEnabled={true}
          domStorageEnabled={true}
          startInLoadingState={true}
          scalesPageToFit={true}
          showsHorizontalScrollIndicator={false}
          showsVerticalScrollIndicator={false}
          onError={(syntheticEvent) => {
            const { nativeEvent } = syntheticEvent;
            console.warn('WebView error: ', nativeEvent);
          }}
          onHttpError={(syntheticEvent) => {
            const { nativeEvent } = syntheticEvent;
            console.warn('WebView HTTP error: ', nativeEvent);
          }}
        />

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <View style={styles.searchBar}>
            <Ionicons name="search" size={18} color="#F9B17A" style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search here"
              placeholderTextColor="#676F9D"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
        </View>

        {/* Location Selector */}
        <View style={styles.locationSelector}>
          <Text style={styles.locationText}>Choose Location</Text>
          <View style={styles.locationIndicator} />
        </View>
      </View>

      {/* Bottom Content Panel */}
      <ScrollView style={styles.bottomPanel} showsVerticalScrollIndicator={false}>
        {/* Category Selection */}
        <View style={styles.categorySection}>
          <Text style={styles.sectionTitle}>What are you looking for?</Text>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            style={styles.categoryScroll}
          >
            {categories.map((category) => (
              <TouchableOpacity
                key={category.id}
                style={[
                  styles.categoryButton,
                  selectedCategory === category.id && styles.categoryButtonActive
                ]}
                onPress={() => handleCategorySelect(category.id)}
              >
                <Ionicons 
                  name={category.icon as any} 
                  size={16} 
                  color={selectedCategory === category.id ? '#2D3250' : '#F9B17A'} 
                />
                <Text style={[
                  styles.categoryText,
                  selectedCategory === category.id && styles.categoryTextActive
                ]}>
                  {category.name}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Results Section */}
        <View style={styles.resultsSection}>
          <Text style={styles.sectionTitle}>Most Liked Overall</Text>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            style={styles.resultsScroll}
          >
            {filteredLocations.map((location) => (
              <TouchableOpacity
                key={location.id}
                style={styles.locationCard}
                onPress={() => handleLocationPress(location)}
              >
                <View style={styles.cardImageContainer}>
                  <Image source={{ uri: location.image }} style={styles.cardImage} />
                </View>
                <View style={styles.cardContent}>
                  <Text style={styles.locationName}>{location.name}</Text>
                  <Text style={styles.locationAddress}>{location.address}</Text>
                  <View style={styles.locationDetails}>
                    <Text style={styles.rating}>
                      {location.rating} ({location.reviewCount.toLocaleString()} reviews)
                    </Text>
                    <Text style={styles.distance}>{location.distance}</Text>
                  </View>
                  {location.cuisine && (
                    <Text style={styles.cuisine}>Cuisine: {location.cuisine}</Text>
                  )}
                </View>
                <TouchableOpacity style={styles.favoriteButton}>
                  <Ionicons name="heart-outline" size={16} color="#F9B17A" />
                </TouchableOpacity>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Additional Categories */}
        <View style={styles.additionalCategories}>
          <Text style={styles.sectionTitle}>Budget Friendly</Text>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            style={styles.resultsScroll}
          >
            {filteredLocations.map((location) => (
              <TouchableOpacity
                key={`budget-${location.id}`}
                style={styles.locationCard}
                onPress={() => handleLocationPress(location)}
              >
                <View style={styles.cardImageContainer}>
                  <Image source={{ uri: location.image }} style={styles.cardImage} />
                </View>
                <View style={styles.cardContent}>
                  <Text style={styles.locationName}>{location.name}</Text>
                  <Text style={styles.locationAddress}>{location.address}</Text>
                  <View style={styles.locationDetails}>
                    <Text style={styles.rating}>
                      {location.rating} ({location.reviewCount.toLocaleString()} reviews)
                    </Text>
                    <Text style={styles.distance}>{location.distance}</Text>
                  </View>
                  {location.cuisine && (
                    <Text style={styles.cuisine}>Cuisine: {location.cuisine}</Text>
                  )}
                </View>
                <TouchableOpacity style={styles.favoriteButton}>
                  <Ionicons name="heart-outline" size={16} color="#F9B17A" />
                </TouchableOpacity>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <View style={styles.additionalCategories}>
          <Text style={styles.sectionTitle}>Cozy Ambience</Text>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            style={styles.resultsScroll}
          >
            {filteredLocations.map((location) => (
              <TouchableOpacity
                key={`cozy-${location.id}`}
                style={styles.locationCard}
                onPress={() => handleLocationPress(location)}
              >
                <View style={styles.cardImageContainer}>
                  <Image source={{ uri: location.image }} style={styles.cardImage} />
                </View>
                <View style={styles.cardContent}>
                  <Text style={styles.locationName}>{location.name}</Text>
                  <Text style={styles.locationAddress}>{location.address}</Text>
                  <View style={styles.locationDetails}>
                    <Text style={styles.rating}>
                      {location.rating} ({location.reviewCount.toLocaleString()} reviews)
                    </Text>
                    <Text style={styles.distance}>{location.distance}</Text>
                  </View>
                  {location.cuisine && (
                    <Text style={styles.cuisine}>Cuisine: {location.cuisine}</Text>
                  )}
                </View>
                <TouchableOpacity style={styles.favoriteButton}>
                  <Ionicons name="heart-outline" size={16} color="#F9B17A" />
                </TouchableOpacity>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </ScrollView>
      
      {/* Floating AI Button */}
      <FloatingAIButton />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2D3250',
  },
  mapContainer: {
    height: height * 0.6,
    position: 'relative',
  },
  map: {
    width: '100%',
    height: '100%',
  },
  searchContainer: {
    position: 'absolute',
    top: 50,
    left: 11,
    right: 11,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#424769',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderWidth: 1.5,
    borderColor: '#676F9D',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#FFFFFF',
  },
  locationSelector: {
    position: 'absolute',
    top: 120,
    left: 0,
    right: 0,
    alignItems: 'center',
    paddingVertical: 20,
  },
  locationText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#F9B17A',
    marginBottom: 10,
  },
  locationIndicator: {
    width: 60,
    height: 7,
    backgroundColor: '#F9B17A',
    borderRadius: 6,
  },
  bottomPanel: {
    backgroundColor: '#424769',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 20,
    paddingHorizontal: 18,
    flex: 1,
    borderWidth: 1,
    borderColor: '#676F9D',
  },
  categorySection: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#F5F5DC',
    marginBottom: 15,
    textAlign: 'left',
    letterSpacing: -0.5,
  },
  categoryScroll: {
    flexDirection: 'row',
  },
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2D3250',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginRight: 10,
    borderWidth: 1.5,
    borderColor: '#676F9D',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  categoryButtonActive: {
    backgroundColor: '#F9B17A',
    borderColor: '#F9B17A',
    shadowColor: '#F9B17A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  categoryText: {
    fontSize: 14,
    color: '#FFFFFF',
    marginLeft: 8,
    fontWeight: '600',
  },
  categoryTextActive: {
    color: '#2D3250',
    fontWeight: '700',
  },
  resultsSection: {
    marginBottom: 20,
  },
  additionalCategories: {
    marginBottom: 20,
  },
  resultsScroll: {
    flexDirection: 'row',
  },
  locationCard: {
    width: 353,
    height: 85,
    backgroundColor: '#2D3250',
    borderRadius: 16,
    marginRight: 15,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#676F9D',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  cardImageContainer: {
    width: 80,
    height: 60,
    borderRadius: 12,
    overflow: 'hidden',
    marginRight: 12,
  },
  cardImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  cardContent: {
    flex: 1,
    paddingVertical: 5,
  },
  locationName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  locationAddress: {
    fontSize: 12,
    color: '#F9B17A',
    marginBottom: 5,
  },
  locationDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 2,
  },
  rating: {
    fontSize: 12,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  distance: {
    fontSize: 12,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  cuisine: {
    fontSize: 12,
    color: '#F9B17A',
    fontWeight: '500',
  },
  favoriteButton: {
    position: 'absolute',
    top: 5,
    right: 5,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default MapsScreen;
