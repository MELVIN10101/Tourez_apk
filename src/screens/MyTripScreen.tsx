import React, { useState, useEffect } from 'react';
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
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import FloatingAIButton from '../components/FloatingAIButton';
import { dataService, Trip } from '../services/DataService';

const { width } = Dimensions.get('window');

const MyTripScreen = () => {
  const navigation = useNavigation();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('ALL');
  const [trips, setTrips] = useState<Trip[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load trips from database or mock data
  useEffect(() => {
    const loadTrips = async () => {
      try {
        setIsLoading(true);
        const tripsData = await dataService.getTrips();
        setTrips(tripsData);
      } catch (error) {
        console.error('Failed to load trips:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadTrips();
  }, []);

  const filteredTrips = trips.filter(trip => {
    const matchesSearch = trip.destination?.toLowerCase().includes(searchQuery.toLowerCase()) || false;
    const matchesFilter = selectedFilter === 'ALL' || 
      (selectedFilter === 'DOMESTIC' && trip.type === 'Domestic Trip') ||
      (selectedFilter === 'INTERNATIONAL' && trip.type === 'International Trip');
    return matchesSearch && matchesFilter;
  });

  const filters = [
    { name: 'ALL', color: '#F9B17A' },
    { name: 'DOMESTIC', color: '#4ECDC4' },
    { name: 'INTERNATIONAL', color: '#FF6B6B' }
  ];

  const handleTripPress = (trip: Trip) => {
    // @ts-ignore - Navigation type issue
    navigation.navigate('AboutThePlace', { trip });
  };

  return (
    <View style={styles.container}>
      {/* Header with Theme Colors */}
      <View style={styles.header}>
        <SafeAreaView style={styles.headerSafeArea}>
          <Text style={styles.headerTitle}>My Trip</Text>
          
          {/* Search Bar */}
          <View style={styles.searchContainer}>
            <View style={styles.searchBar}>
              <Ionicons name="search" size={18} color="#F9B17A" style={styles.searchIcon} />
              <TextInput
                style={styles.searchInput}
                placeholder="Search your trips..."
                placeholderTextColor="#676F9D"
                value={searchQuery}
                onChangeText={setSearchQuery}
              />
            </View>
          </View>

          {/* Filter Tabs */}
          <View style={styles.filterTabs}>
            {filters.map((filter) => (
              <TouchableOpacity
                key={filter.name}
                style={[
                  styles.filterTab,
                  selectedFilter === filter.name && styles.activeFilterTab,
                ]}
                onPress={() => setSelectedFilter(filter.name)}
              >
                <View style={styles.filterTabContent}>
                  <View style={[styles.filterDot, { backgroundColor: filter.color }]} />
                  <Text
                    style={[
                      styles.filterTabText,
                      selectedFilter === filter.name && styles.activeFilterTabText,
                    ]}
                  >
                    {filter.name}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </SafeAreaView>
      </View>

      {/* Content */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {filteredTrips.map((trip) => (
          <TouchableOpacity 
            key={trip.id} 
            style={styles.tripCard}
            onPress={() => handleTripPress(trip)}
          >
            <View style={styles.cardContent}>
              <View style={styles.tripImageContainer}>
                <Image source={{ uri: trip.image }} style={styles.tripImage} />
              </View>
              
              <View style={styles.tripDetails}>
                <Text style={styles.destinationName}>{trip.destination}</Text>
                <Text style={styles.tripType}>{trip.type}</Text>
                <Text style={styles.planText}>{trip.plan}</Text>
              </View>
              
              <View style={styles.tripMeta}>
                <View style={[styles.statusIndicator, { backgroundColor: trip.color }]} />
              </View>
            </View>
          </TouchableOpacity>
        ))}
        
        {/* Empty State */}
        {filteredTrips.length === 0 && (
          <View style={styles.emptyState}>
            <Ionicons name="airplane-outline" size={64} color="#CCCCCC" />
            <Text style={styles.emptyStateTitle}>No trips found</Text>
            <Text style={styles.emptyStateSubtitle}>
              {searchQuery ? 'Try adjusting your search' : 'Start planning your next adventure!'}
            </Text>
          </View>
            )}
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
  header: {
    backgroundColor: '#1A1F3A',
    paddingBottom: 20,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  headerSafeArea: {
    paddingTop: 20,
    paddingHorizontal: 20,
    paddingBottom: 10,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 20,
    letterSpacing: -0.5,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    gap: 12,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#424769',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 4,
    borderWidth: 1.5,
    borderColor: '#676F9D',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '400',
  },
  filterTabs: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 20,
  },
  filterTabContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  filterDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  filterTab: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: '#424769',
    borderWidth: 1.5,
    borderColor: '#676F9D',
  },
  activeFilterTab: {
    backgroundColor: '#F9B17A',
    borderColor: '#F9B17A',
    shadowColor: '#F9B17A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  filterTabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  activeFilterTabText: {
    color: '#2D3250',
    fontWeight: '700',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  tripCard: {
    backgroundColor: '#424769',
    borderRadius: 16,
    marginBottom: 15,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
    borderWidth: 1,
    borderColor: '#676F9D',
  },
  cardContent: {
    flexDirection: 'row',
    padding: 16,
    alignItems: 'center',
  },
  tripImageContainer: {
    width: 80,
    height: 60,
    borderRadius: 12,
    overflow: 'hidden',
    marginRight: 12,
  },
  tripImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  tripDetails: {
    flex: 1,
    paddingVertical: 5,
  },
  destinationName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
    textTransform: 'uppercase',
    marginBottom: 5,
  },
  tripType: {
    fontSize: 14,
    fontWeight: '600',
    color: '#F9B17A',
    marginBottom: 5,
  },
  planText: {
    fontSize: 12,
    fontWeight: '400',
    color: '#FFFFFF',
  },
  tripMeta: {
    alignItems: 'flex-end',
    paddingVertical: 5,
  },
  companionText: {
    fontSize: 10,
    fontWeight: '500',
    color: '#FFFFFF',
    marginBottom: 5,
  },
  statusIndicator: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyStateTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#F9B17A',
    marginTop: 20,
    marginBottom: 10,
    textAlign: 'center',
    letterSpacing: -0.5,
  },
  emptyStateSubtitle: {
    fontSize: 16,
    color: '#FFFFFF',
    textAlign: 'center',
    paddingHorizontal: 40,
  },
});

export default MyTripScreen;
