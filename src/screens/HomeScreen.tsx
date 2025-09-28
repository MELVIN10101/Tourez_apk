import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Image,
  Dimensions,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import FloatingAIButton from '../components/FloatingAIButton';

const { width } = Dimensions.get('window');

const HomeScreen = () => {
  const navigation = useNavigation();

  const navigateToHighlights = () => {
    navigation.navigate('Highlights' as never);
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
      {/* Beautiful Header Section */}
      <View style={styles.headerGradient}>
        <SafeAreaView style={styles.headerSafeArea}>
          {/* Header Content */}
          <View style={styles.headerContent}>
            <View style={styles.headerTop}>
              <View style={styles.headerTextContainer}>
                <Text style={styles.headerGreeting}>Welcome to Tourez</Text>
                <Text style={styles.headerTitle}>Find Your Perfect Trip Today!</Text>
                <Text style={styles.headerSubtitle}>Where Will Your Next Story Begin?</Text>
              </View>
              
              {/* Profile/Notification Icons */}
              <View style={styles.headerActions}>
                <TouchableOpacity 
                  style={styles.headerIconButton}
                  onPress={() => navigation.navigate('Auth' as never)}
                >
                  <Ionicons name="id-card-outline" size={22} color="#F5F5DC" />
                </TouchableOpacity>
                <TouchableOpacity style={styles.headerIconButton}>
                  <Ionicons name="notifications-outline" size={22} color="#F5F5DC" />
                  <View style={styles.notificationBadge} />
                </TouchableOpacity>
                <TouchableOpacity style={styles.headerIconButton}>
                  <Ionicons name="person-outline" size={22} color="#F5F5DC" />
                </TouchableOpacity>
              </View>
            </View>
            
            {/* Enhanced Search Bar */}
            <View style={styles.searchContainer}>
              <Ionicons name="search" size={20} color="#F5F5DC" style={styles.searchIcon} />
              <TextInput
                style={styles.searchInput}
                placeholder="Search destinations, activities..."
                placeholderTextColor="#A4B3B6"
              />
              <TouchableOpacity style={styles.searchFilterButton}>
                <Ionicons name="options-outline" size={18} color="#F5F5DC" />
              </TouchableOpacity>
            </View>
            
          </View>
        </SafeAreaView>
      </View>

      {/* Trip Planning Form */}
      <View style={styles.tripFormContainer}>
        <View style={styles.formField}>
          <Text style={styles.formLabel}>STARTING FROM</Text>
          <TextInput
            style={styles.formInput}
            placeholder="Enter departure city"
            placeholderTextColor="#A4B3B6"
          />
        </View>
        <View style={styles.formField}>
          <Text style={styles.formLabel}>TRAVELLING TO</Text>
          <TextInput
            style={styles.formInput}
            placeholder="Enter destination city"
            placeholderTextColor="#A4B3B6"
          />
        </View>
        <View style={styles.formRow}>
          <View style={styles.formField}>
            <Text style={styles.formLabel}>START DATE</Text>
            <TextInput
              style={styles.formInput}
              placeholder="DD/MM/YYYY"
              placeholderTextColor="#A4B3B6"
            />
          </View>
          <View style={styles.formField}>
            <Text style={styles.formLabel}>END DATE</Text>
            <TextInput
              style={styles.formInput}
              placeholder="DD/MM/YYYY"
              placeholderTextColor="#A4B3B6"
            />
          </View>
        </View>
        <View style={styles.formField}>
          <Text style={styles.formLabel}>NO OF PEOPLE</Text>
          <TextInput
            style={styles.formInput}
            placeholder="Number of travelers"
            placeholderTextColor="#A4B3B6"
            keyboardType="numeric"
          />
        </View>
        <TouchableOpacity style={styles.searchButton}>
          <Text style={styles.searchButtonText}>SEARCH</Text>
        </TouchableOpacity>
      </View>

      {/* Top Tourist Spots */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Top Tourist Spots</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
          <View style={styles.touristCard}>
            <Image
              source={{ uri: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=300&h=200&fit=crop' }}
              style={styles.cardImage}
            />
            <View style={styles.cardOverlay}>
              <Text style={styles.cardTitle}>HYDERABAD</Text>
              <Text style={styles.cardSubtitle}>The City of Nizams</Text>
            </View>
            <View style={styles.ratingContainer}>
              <View style={styles.ratingBox}>
                <Ionicons name="star" size={8} color="#FFD700" />
                <Text style={styles.ratingText}>4.2 (3.8k)</Text>
              </View>
            </View>
          </View>
          
          <View style={styles.touristCard}>
            <Image
              source={{ uri: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=300&h=200&fit=crop' }}
              style={styles.cardImage}
            />
            <View style={styles.cardOverlay}>
              <Text style={styles.cardTitle}>KANYAKUMARI</Text>
              <Text style={styles.cardSubtitle}>Land's End of India</Text>
            </View>
            <View style={styles.ratingContainer}>
              <View style={styles.ratingBox}>
                <Ionicons name="star" size={8} color="#FFD700" />
                <Text style={styles.ratingText}>4.2 (3.8k)</Text>
              </View>
            </View>
          </View>
          
          <View style={styles.touristCard}>
            <Image
              source={{ uri: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=300&h=200&fit=crop' }}
              style={styles.cardImage}
            />
            <View style={styles.cardOverlay}>
              <Text style={styles.cardTitle}>DELHI</Text>
              <Text style={styles.cardSubtitle}>The Capital City</Text>
            </View>
            <View style={styles.ratingContainer}>
              <View style={styles.ratingBox}>
                <Ionicons name="star" size={8} color="#FFD700" />
                <Text style={styles.ratingText}>4.2 (3.8k)</Text>
              </View>
            </View>
          </View>
        </ScrollView>
      </View>

      {/* Trip Combos & Best Deals */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Trip Combos & Best Deals</Text>
        <View style={styles.comboCard}>
          <View style={styles.comboImages}>
            <Image
              source={{ uri: 'https://images.unsplash.com/photo-1539650116574-75c0c6d73c6e?w=100&h=70&fit=crop' }}
              style={styles.comboImage}
            />
            <Image
              source={{ uri: 'https://images.unsplash.com/photo-1506905925346-14b1e0c0e906?w=100&h=70&fit=crop' }}
              style={styles.comboImage}
            />
            <Image
              source={{ uri: 'https://images.unsplash.com/photo-1513639766231-7b3b1a5b07a9?w=100&h=70&fit=crop' }}
              style={styles.comboImage}
            />
            <Image
              source={{ uri: 'https://images.unsplash.com/photo-1506905925346-14b1e0c0e906?w=100&h=70&fit=crop' }}
              style={styles.comboImage}
            />
            <Image
              source={{ uri: 'https://binham.travel/wp-content/uploads/2025/01/italy-tour-packages.jpg' }}
              style={styles.comboImage}
            />
          </View>
          <View style={styles.comboContent}>
            <Text style={styles.comboTitle}>ITALY</Text>
            <Text style={styles.comboDescription}>Exploring the iconic cities of Rome, Venice, Florence, and Milan</Text>
            <View style={styles.comboRating}>
              <View style={styles.ratingBox}>
                <Ionicons name="star" size={8} color="#FFD700" />
                <Text style={styles.ratingText}>4.2 (3.8k)</Text>
              </View>
            </View>
          </View>
        </View>
      </View>

      {/* Festive Highlights */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Festive Highlights</Text>
        <View style={styles.festiveCard}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=300&h=200&fit=crop' }}
            style={styles.festiveImage}
          />
          <View style={styles.festiveOverlay}>
            <Text style={styles.festiveTitle}>Easter Week in Seville</Text>
            <Text style={styles.festiveSubtitle}>SEMANA SANTA</Text>
            <Text style={styles.festiveDescription}>
              An awe-inspiring week of passionate processions and vibrant traditions marking Holy Week.
            </Text>
            <Text style={styles.festiveDate}>27 Mar 2026 - 05 Apr 2026</Text>
            <Text style={styles.festiveMore}>Click for more info</Text>
          </View>
        </View>
      </View>

      {/* Holidays by Theme */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Holidays by Theme</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.themeScroll}>
          <View style={styles.themeItem}>
            <View style={styles.themeCircle}>
              <Ionicons name="people" size={32} color="#2D3250" />
            </View>
            <Text style={styles.themeText}>Family</Text>
          </View>
          <View style={styles.themeItem}>
            <View style={[styles.themeCircle, { backgroundColor: '#FF6B6B' }]}>
              <Ionicons name="heart" size={32} color="#FFFFFF" />
            </View>
            <Text style={styles.themeText}>Honeymoon</Text>
          </View>
          <View style={styles.themeItem}>
            <View style={[styles.themeCircle, { backgroundColor: '#4ECDC4' }]}>
              <Ionicons name="diamond" size={32} color="#FFFFFF" />
            </View>
            <Text style={styles.themeText}>Luxe Holidays</Text>
          </View>
          <View style={styles.themeItem}>
            <View style={[styles.themeCircle, { backgroundColor: '#45B7D1' }]}>
              <Ionicons name="people-circle" size={32} color="#FFFFFF" />
            </View>
            <Text style={styles.themeText}>Group Tours</Text>
          </View>
          <View style={styles.themeItem}>
            <View style={[styles.themeCircle, { backgroundColor: '#96CEB4' }]}>
              <Ionicons name="accessibility" size={32} color="#FFFFFF" />
            </View>
            <Text style={styles.themeText}>Senior Group Tours</Text>
          </View>
        </ScrollView>
      </View>

      {/* Weekend Getaways */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Weekend Getaways</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
          <View style={styles.touristCard}>
            <Image
              source={{ uri: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=300&h=200&fit=crop' }}
              style={styles.cardImage}
            />
            <View style={styles.cardOverlay}>
              <Text style={styles.cardTitle}>GOA</Text>
              <Text style={styles.cardSubtitle}>A Perfect Holiday Destination</Text>
            </View>
          </View>
          
          <View style={styles.touristCard}>
            <Image
              source={{ uri: 'https://cdn.britannica.com/27/242227-050-48358A10/Mysore-Palace-Mysuru-Karnataka-India.jpg' }}
              style={styles.cardImage}
            />
            <View style={styles.cardOverlay}>
              <Text style={styles.cardTitle}>MYSORE</Text>
              <Text style={styles.cardSubtitle}>The City of Palaces</Text>
            </View>
          </View>
          
          <View style={styles.touristCard}>
            <Image
              source={{ uri: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=300&h=200&fit=crop' }}
              style={styles.cardImage}
            />
            <View style={styles.cardOverlay}>
              <Text style={styles.cardTitle}>JAIPUR</Text>
              <Text style={styles.cardSubtitle}>The Pink City</Text>
            </View>
          </View>
        </ScrollView>
      </View>

      {/* Popular Picks */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Popular Picks</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
          <View style={styles.popularCard}>
            <Image
              source={{ uri: 'https://www.holidify.com/images/bgImages/BALI.jpg' }}
              style={styles.popularImage}
            />
            <View style={styles.popularLabel}>
              <Text style={styles.popularLabelText}>BALI</Text>
            </View>
          </View>
          
          <View style={styles.popularCard}>
            <Image
              source={{ uri: 'https://images.unsplash.com/photo-1528127269322-539801943592?w=300&h=200&fit=crop' }}
              style={styles.popularImage}
            />
            <View style={styles.popularLabel}>
              <Text style={styles.popularLabelText}>VIETNAM</Text>
            </View>
          </View>
          
          <View style={styles.popularCard}>
            <Image
              source={{ uri: 'https://static.independent.co.uk/2025/04/25/13/42/iStock-1498516775.jpg' }}
              style={styles.popularImage}
            />
            <View style={styles.popularLabel}>
              <Text style={styles.popularLabelText}>PARIS</Text>
            </View>
          </View>
        </ScrollView>
      </View>

      {/* Make Your Own Route */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Make Your Own Route</Text>
        <Text style={styles.routeDescription}>Design Your Perfect Journey, Your Way</Text>
        <TouchableOpacity style={styles.startButton}>
          <Text style={styles.startButtonText}>Start →</Text>
        </TouchableOpacity>
      </View>

            </ScrollView>
      
      {/* Floating AI Button - Fixed Position */}
      <FloatingAIButton />
      
      {/* Floating Highlights Button */}
      <TouchableOpacity style={styles.floatingHighlightsButton} onPress={navigateToHighlights}>
        <Ionicons name="play" size={20} color="#FFFFFF" />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2D3250',
  },
  // Beautiful Header Styles
  headerGradient: {
    backgroundColor: '#1A1F3A',
    paddingBottom: 20,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  headerSafeArea: {
    flex: 1,
  },
  headerContent: {
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  headerTextContainer: {
    flex: 1,
    marginRight: 15,
  },
  headerGreeting: {
    fontSize: 14,
    fontWeight: '500',
    color: '#F5F5DC',
    marginBottom: 4,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 6,
    lineHeight: 30,
    letterSpacing: -0.5,
  },
  headerSubtitle: {
    fontSize: 16,
    fontWeight: '400',
    color: '#FFFFFF',
    lineHeight: 22,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingTop: 28,
  },
  headerIconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#2D3250',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  notificationBadge: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#DCB261',
  },
  // Enhanced Search Bar
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#424769',
    borderRadius: 25,
    paddingHorizontal: 20,
    paddingVertical: 15,
    marginBottom: 20,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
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
  searchFilterButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#676F9D',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  // Floating Highlights Button
  floatingHighlightsButton: {
    position: 'absolute',
    bottom: 100,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#DCB261',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#DCB261',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
    zIndex: 1000,
  },
  // Enhanced Trip Planning Form
  tripFormContainer: {
    backgroundColor: '#424769',
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 24,
    marginBottom: 24,
    marginTop: -10,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  formField: {
    marginBottom: 20,
  },
  formRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 16,
  },
  formLabel: {
    fontSize: 12,
    color: '#F5F5DC',
    marginBottom: 8,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  formInput: {
    borderBottomWidth: 2,
    borderBottomColor: '#676F9D',
    paddingVertical: 12,
    paddingHorizontal: 0,
    fontSize: 16,
    color: '#FFFFFF',
    backgroundColor: 'transparent',
  },
  searchButton: {
    backgroundColor: '#F9B17A',
    borderRadius: 25,
    paddingVertical: 14,
    paddingHorizontal: 32,
    alignSelf: 'flex-end',
    marginTop: 16,
    shadowColor: '#F9B17A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  searchButtonText: {
    color: '#2D3250',
    fontSize: 14,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  // Enhanced Section Styling
  section: {
    marginBottom: 32,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#F5F5DC',
    marginBottom: 20,
    textAlign: 'left',
  },
  horizontalScroll: {
    flexDirection: 'row',
  },
  // Enhanced Tourist Cards
  touristCard: {
    width: 140,
    height: 180,
    marginRight: 16,
    borderRadius: 16,
    overflow: 'hidden',
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  cardImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  cardOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(45, 50, 80, 0.95)',
    padding: 12,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  cardSubtitle: {
    fontSize: 11,
    color: '#F5F5DC',
    fontWeight: '500',
  },
  ratingContainer: {
    position: 'absolute',
    top: 12,
    right: 12,
  },
  ratingBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(249, 177, 122, 0.9)',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  ratingText: {
    fontSize: 10,
    color: '#2D3250',
    marginLeft: 4,
    fontWeight: '600',
  },
  // Enhanced Combo Card
  comboCard: {
    backgroundColor: '#424769',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  comboImages: {
    flexDirection: 'row',
    marginBottom: 16,
    gap: 8,
  },
  comboImage: {
    width: 80,
    height: 60,
    borderRadius: 8,
  },
  comboContent: {
    alignItems: 'center',
  },
  comboTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  comboDescription: {
    fontSize: 14,
    color: '#F5F5DC',
    textAlign: 'center',
    marginBottom: 16,
    lineHeight: 20,
  },
  comboRating: {
    alignSelf: 'flex-end',
  },
  // Enhanced Festive Card
  festiveCard: {
    height: 280,
    borderRadius: 20,
    overflow: 'hidden',
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  festiveImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  festiveOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    padding: 24,
  },
  festiveTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
    textTransform: 'uppercase',
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  festiveSubtitle: {
    fontSize: 12,
    color: '#FFD700',
    marginBottom: 12,
    fontWeight: '600',
    letterSpacing: 1,
  },
  festiveDescription: {
    fontSize: 14,
    color: '#F8F9FA',
    marginBottom: 16,
    lineHeight: 20,
  },
  festiveDate: {
    fontSize: 12,
    color: '#E9ECEF',
    marginBottom: 8,
    fontWeight: '500',
  },
  festiveMore: {
    fontSize: 12,
    color: '#FFFFFF',
    textAlign: 'right',
    fontWeight: '600',
  },
  // Enhanced Theme Items
  themeScroll: {
    flexDirection: 'row',
  },
  themeItem: {
    alignItems: 'center',
    marginRight: 24,
  },
  themeCircle: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#E9ECEF',
    marginBottom: 12,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  themeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  // Enhanced Popular Cards
  popularCard: {
    width: 140,
    height: 120,
    marginRight: 16,
    borderRadius: 16,
    overflow: 'hidden',
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  popularImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  popularLabel: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: '#DCB261',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
    shadowColor: '#193D40',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  popularLabelText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  // Enhanced Route Section
  routeDescription: {
    fontSize: 16,
    color: '#F5F5DC',
    marginBottom: 20,
    lineHeight: 24,
    textAlign: 'center',
  },
  startButton: {
    backgroundColor: '#F9B17A',
    borderRadius: 30,
    paddingVertical: 16,
    paddingHorizontal: 40,
    alignSelf: 'center',
    shadowColor: '#F9B17A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  startButtonText: {
    color: '#2D3250',
    fontSize: 16,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
});

export default HomeScreen;
