import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import FloatingAIButton from '../components/FloatingAIButton';

const { width, height } = Dimensions.get('window');

interface Trip {
  id: string;
  destination: string;
  type: 'Domestic Trip' | 'International Trip';
  plan: string;
  companion: string;
  image: string;
  color: string;
}

interface RouteParams {
  trip: Trip;
}

const AboutThePlaceScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { trip } = route.params as RouteParams;

  const handleBack = () => {
    navigation.goBack();
  };

  const handleStartTrip = () => {
    // Handle start trip action
    console.log('Starting trip to', trip.destination);
  };

  return (
    <View style={styles.container}>
      {/* Hero Image */}
      <View style={styles.heroContainer}>
        <Image source={{ uri: trip.image }} style={styles.heroImage} />
        
        {/* Back Button */}
        <TouchableOpacity 
          style={styles.backButton}
          onPress={handleBack}
        >
          <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
        </TouchableOpacity>

        {/* Location Info */}
        <View style={styles.locationInfo}>
          <Ionicons name="location" size={8} color="#FFFFFF" />
          <Text style={styles.locationText}>{trip.destination}</Text>
        </View>
      </View>

      {/* Trip Details Cards */}
      <View style={styles.detailsContainer}>
        <View style={styles.detailCard}>
          <View style={styles.detailIconContainer}>
            <Image 
              source={{ uri: 'https://images.unsplash.com/photo-1506905925346-14b1e0c0e906?w=50&h=50&fit=crop' }} 
              style={styles.detailIcon}
            />
          </View>
          <View style={styles.detailTextContainer}>
            <Text style={styles.detailValue}>1 week</Text>
            <Text style={styles.detailLabel}>No of days</Text>
          </View>
        </View>

        <View style={styles.detailCard}>
          <View style={styles.detailIconContainer}>
            <Image 
              source={{ uri: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop' }} 
              style={styles.detailIcon}
            />
          </View>
          <View style={styles.detailTextContainer}>
            <Text style={styles.detailValue}>4 Members</Text>
            <Text style={styles.detailLabel}>No of people</Text>
          </View>
        </View>

        <View style={styles.detailCard}>
          <View style={styles.detailIconContainer}>
            <Image 
              source={{ uri: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=50&h=50&fit=crop' }} 
              style={styles.detailIcon}
            />
          </View>
          <View style={styles.detailTextContainer}>
            <Text style={styles.detailValue}>4 Lakhs</Text>
            <Text style={styles.detailLabel}>Budget</Text>
          </View>
        </View>
      </View>

      {/* Itinerary Title */}
      <View style={styles.titleContainer}>
        <Text style={styles.itineraryTitle}>7-day Bali itinerary</Text>
      </View>

      {/* Itinerary Content */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.itineraryContent}>
          <Text style={styles.itineraryText}>
            Day 1 – Arrival & Relax{'\n\n'}
            Arrive at Ngurah Rai International Airport (Denpasar).{'\n'}
            Transfer to hotel (choose Seminyak/Kuta for beach & nightlife OR Ubud for nature & culture).{'\n'}
            Evening: Relax on Seminyak Beach / Kuta Beach.{'\n'}
            Dinner at a local restaurant or beach café.{'\n\n'}

            Day 2 – Ubud & Culture{'\n\n'}
            Morning: Visit Tegalalang Rice Terraces.{'\n'}
            Explore Sacred Monkey Forest Sanctuary.{'\n'}
            Afternoon: Visit Ubud Palace & Ubud Art Market.{'\n'}
            Evening: Enjoy a traditional Balinese dance performance in Ubud.{'\n\n'}

            Day 3 – Waterfalls & Temples{'\n\n'}
            Day trip around Ubud region.{'\n'}
            Visit Tegenungan Waterfall or Tukad Cepung Waterfall.{'\n'}
            Head to Goa Gajah (Elephant Cave) & Gunung Kawi Temple.{'\n'}
            Evening: Relax at a spa with Balinese massage.{'\n\n'}

            Day 4 – Nusa Penida Island Trip{'\n\n'}
            Take a speedboat to Nusa Penida.{'\n'}
            Explore Kelingking Beach (T-Rex view), Broken Beach, and Angel's Billabong.{'\n'}
            Swim/snorkel at Crystal Bay.{'\n'}
            Return to Bali by evening.{'\n\n'}

            Day 5 – Volcano & Lake Batur{'\n\n'}
            Early morning trek (optional) to Mount Batur for sunrise (amazing view).{'\n'}
            Visit Lake Batur & hot springs nearby.{'\n'}
            Return to hotel & rest.{'\n'}
            Evening: Relaxed dinner at Seminyak Beach Club.{'\n\n'}

            Day 6 – South Bali Beaches & Uluwatu{'\n\n'}
            Morning: Visit Padang Padang Beach or Dreamland Beach.{'\n'}
            Afternoon: Explore Uluwatu Temple (cliffside views).{'\n'}
            Sunset: Watch Kecak Fire Dance at Uluwatu.{'\n'}
            Dinner at Jimbaran Bay seafood cafés.{'\n\n'}

            Day 7 – Shopping & Departure{'\n\n'}
            Morning: Free time for shopping in Seminyak, Kuta, or Ubud markets.{'\n'}
            Last-minute spa session or beach walk.{'\n'}
            Transfer to airport & fly back to Chennai.
          </Text>
        </View>

        {/* Gallery Section */}
        <View style={styles.gallerySection}>
          <View style={styles.galleryContainer}>
            <Image 
              source={{ uri: 'https://images.unsplash.com/photo-1549144520-3fe3f1752002?w=80&h=80&fit=crop' }} 
              style={styles.galleryImage}
            />
            <Image 
              source={{ uri: 'https://images.unsplash.com/photo-1533105079780-fdcd0d70d280?w=80&h=80&fit=crop' }} 
              style={styles.galleryImage}
            />
            <Image 
              source={{ uri: 'https://images.unsplash.com/photo-1566073771259-6a85073771259?w=80&h=80&fit=crop' }} 
              style={styles.galleryImage}
            />
            <View style={styles.morePhotosContainer}>
              <Text style={styles.morePhotosText}>More photos</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Start Trip Button */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.startButton} onPress={handleStartTrip}>
          <Text style={styles.startButtonText}>Start Your Trip</Text>
        </TouchableOpacity>
      </View>

      {/* Floating AI Button */}
      <FloatingAIButton />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  heroContainer: {
    height: 240,
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  backButton: {
    position: 'absolute',
    top: 50,
    left: 22,
    width: 10,
    height: 13.67,
    justifyContent: 'center',
    alignItems: 'center',
  },
  locationInfo: {
    position: 'absolute',
    bottom: 20,
    left: 36,
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationText: {
    fontSize: 17,
    fontWeight: '500',
    color: '#FFFFFF',
    marginLeft: 5,
    textShadowColor: 'rgba(0, 0, 0, 0.25)',
    textShadowOffset: { width: 0, height: 4 },
    textShadowRadius: 4,
  },
  detailsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingTop: 12,
    paddingBottom: 5,
  },
  detailCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingVertical: 5,
    paddingHorizontal: 6,
    borderRadius: 20,
    minWidth: 99,
    height: 41,
  },
  detailIconContainer: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#EBEBEB',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 6,
  },
  detailIcon: {
    width: 25,
    height: 25,
    borderRadius: 12.5,
  },
  detailTextContainer: {
    flex: 1,
  },
  detailValue: {
    fontSize: 11,
    fontWeight: '500',
    color: '#000000',
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  detailLabel: {
    fontSize: 11,
    fontWeight: '400',
    color: '#686868',
    textTransform: 'uppercase',
  },
  titleContainer: {
    paddingHorizontal: 25,
    paddingTop: 20,
    paddingBottom: 10,
  },
  itineraryTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000000',
    textTransform: 'uppercase',
  },
  content: {
    flex: 1,
    paddingHorizontal: 25,
  },
  itineraryContent: {
    paddingBottom: 20,
  },
  itineraryText: {
    fontSize: 12,
    fontWeight: '400',
    color: '#000000',
    lineHeight: 14.4,
  },
  gallerySection: {
    marginBottom: 20,
  },
  galleryContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    marginBottom: 20,
  },
  galleryImage: {
    width: 80,
    height: 80,
    borderRadius: 5,
    marginLeft: 10,
    shadowColor: '#000',
    shadowOffset: { width: 1, height: 1 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 2,
  },
  morePhotosContainer: {
    width: 80,
    height: 80,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
    shadowColor: '#000',
    shadowOffset: { width: 1, height: 1 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 2,
  },
  morePhotosText: {
    fontSize: 8,
    fontWeight: '500',
    color: '#FFFFFF',
    textTransform: 'uppercase',
  },
  buttonContainer: {
    paddingHorizontal: 25,
    paddingBottom: 20,
  },
  startButton: {
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    borderRadius: 6,
    paddingVertical: 15,
    alignItems: 'center',
  },
  startButtonText: {
    fontSize: 18,
    fontWeight: '400',
    color: '#FFFFFF',
  },
});

export default AboutThePlaceScreen;