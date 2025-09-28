import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
  Video,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

const { width, height } = Dimensions.get('window');

interface Highlight {
  id: string;
  title: string;
  description: string;
  videoUrl: string;
  thumbnailUrl: string;
  likes: number;
  comments: number;
  author: string;
  location: string;
  duration: string;
}

const HighlightsScreen = () => {
  const navigation = useNavigation();
  const [currentHighlight, setCurrentHighlight] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<Video>(null);

  const highlights: Highlight[] = [
    {
      id: '1',
      title: "Louvre Wonders: Paris' Timeless Art Treasure",
      description: "Whether you're an art lover or a curious explorer, step into the Louvre Museum and immerse yourself in Paris' unparalleled collection, where iconic masterpieces and inspiring history await at every turn",
      videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
      thumbnailUrl: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800&h=600&fit=crop',
      likes: 14500,
      comments: 3200,
      author: '@traveler_paris',
      location: 'Louvre Museum, Paris',
      duration: '2:45'
    },
    {
      id: '2',
      title: "Santorini Sunset Magic",
      description: "Experience the breathtaking beauty of Santorini's famous sunsets from the iconic blue-domed churches of Oia. A moment of pure magic that will stay with you forever.",
      videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
      thumbnailUrl: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800&h=600&fit=crop',
      likes: 28900,
      comments: 5600,
      author: '@greek_adventures',
      location: 'Oia, Santorini',
      duration: '1:30'
    },
    {
      id: '3',
      title: "Tokyo Street Food Journey",
      description: "Dive into the vibrant street food culture of Tokyo's bustling markets. From fresh sushi to steaming ramen, discover the flavors that make Japan a food lover's paradise.",
      videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
      thumbnailUrl: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&h=600&fit=crop',
      likes: 18700,
      comments: 4200,
      author: '@tokyo_eats',
      location: 'Tsukiji Market, Tokyo',
      duration: '3:15'
    }
  ];

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleNext = () => {
    setCurrentHighlight((prev) => (prev + 1) % highlights.length);
    setIsPlaying(false);
  };

  const handlePrevious = () => {
    setCurrentHighlight((prev) => (prev - 1 + highlights.length) % highlights.length);
    setIsPlaying(false);
  };

  const formatNumber = (num: number) => {
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'k';
    }
    return num.toString();
  };

  const currentHighlightData = highlights[currentHighlight];

  return (
    <View style={styles.container}>
      {/* Back Button */}
      <TouchableOpacity 
        style={styles.backButton} 
        onPress={() => navigation.goBack()}
      >
        <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
      </TouchableOpacity>

      {/* Video Background */}
      <View style={styles.videoContainer}>
        <Image
          source={{ uri: currentHighlightData.thumbnailUrl }}
          style={styles.videoBackground}
          resizeMode="cover"
        />
        
        {/* Video Overlay */}
        <View style={styles.videoOverlay}>
          <TouchableOpacity style={styles.playButton} onPress={handlePlayPause}>
            <Ionicons 
              name={isPlaying ? "pause" : "play"} 
              size={50} 
              color="#FFFFFF" 
            />
          </TouchableOpacity>
        </View>

        {/* Navigation Arrows */}
        <TouchableOpacity style={styles.navButtonLeft} onPress={handlePrevious}>
          <Ionicons name="chevron-back" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.navButtonRight} onPress={handleNext}>
          <Ionicons name="chevron-forward" size={24} color="#FFFFFF" />
        </TouchableOpacity>

        {/* Progress Indicator */}
        <View style={styles.progressContainer}>
          {highlights.map((_, index) => (
            <View
              key={index}
              style={[
                styles.progressDot,
                index === currentHighlight && styles.progressDotActive
              ]}
            />
          ))}
        </View>
      </View>

      {/* Content Overlay */}
      <View style={styles.contentOverlay}>
        <View style={styles.contentContainer}>
          <Text style={styles.discoverText}>Discover</Text>
          
          <View style={styles.highlightInfo}>
            <Text style={styles.highlightTitle}>{currentHighlightData.title}</Text>
            <Text style={styles.highlightDescription}>{currentHighlightData.description}</Text>
            
            <TouchableOpacity style={styles.readMoreButton}>
              <Text style={styles.readMoreText}>Read More</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Social Media Stats */}
      <View style={styles.socialStats}>
        <View style={styles.statItem}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop' }}
            style={styles.profileImage}
          />
          <Text style={styles.statNumber}>{formatNumber(currentHighlightData.likes)}</Text>
        </View>
        
        <View style={styles.statItem}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop' }}
            style={styles.profileImage}
          />
          <Text style={styles.statNumber}>{formatNumber(currentHighlightData.comments)}</Text>
        </View>
      </View>

      {/* AI Assistant Button */}
      <TouchableOpacity style={styles.aiButton}>
        <View style={styles.aiButtonBackground}>
          <Ionicons name="sparkles" size={20} color="#FFFFFF" />
        </View>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  backButton: {
    position: 'absolute',
    top: 50,
    left: 20,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  videoContainer: {
    flex: 1,
    position: 'relative',
  },
  videoBackground: {
    width: '100%',
    height: '100%',
  },
  videoOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },
  playButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  navButtonLeft: {
    position: 'absolute',
    left: 20,
    top: '50%',
    transform: [{ translateY: -12 }],
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  navButtonRight: {
    position: 'absolute',
    right: 20,
    top: '50%',
    transform: [{ translateY: -12 }],
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressContainer: {
    position: 'absolute',
    bottom: 20,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
  },
  progressDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
  progressDotActive: {
    backgroundColor: '#FFFFFF',
  },
  contentOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 252,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    backdropFilter: 'blur(15px)',
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 24,
  },
  discoverText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  highlightInfo: {
    flex: 1,
  },
  highlightTitle: {
    fontSize: 12,
    fontWeight: '500',
    color: '#FFFFFF',
    lineHeight: 14.4,
    marginBottom: 8,
  },
  highlightDescription: {
    fontSize: 12,
    fontWeight: '500',
    color: '#FFFFFF',
    lineHeight: 14.4,
    marginBottom: 16,
    opacity: 0.9,
  },
  readMoreButton: {
    width: 107,
    height: 32,
    backgroundColor: 'rgba(130, 130, 130, 0.5)',
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
    backdropFilter: 'blur(4px)',
  },
  readMoreText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  socialStats: {
    position: 'absolute',
    right: 20,
    bottom: 100,
    gap: 20,
  },
  statItem: {
    alignItems: 'center',
    gap: 4,
  },
  profileImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  statNumber: {
    fontSize: 12,
    fontWeight: '400',
    color: '#FFFFFF',
  },
  aiButton: {
    position: 'absolute',
    right: 20,
    bottom: 200,
  },
  aiButtonBackground: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.88)',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
});

export default HighlightsScreen;
