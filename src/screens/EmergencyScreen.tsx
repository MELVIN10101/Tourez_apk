import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
  Alert,
  Linking,
  Modal,
  TextInput,
  StatusBar,
  Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import FloatingAIButton from '../components/FloatingAIButton';

const { width, height } = Dimensions.get('window');

interface EmergencyContact {
  id: string;
  name: string;
  number: string;
  icon: string;
  color: string;
  description: string;
  isQuickCall?: boolean;
}

interface FamilyContact {
  id: string;
  name: string;
  number: string;
  relationship: string;
  avatar?: string;
}

const EmergencyScreen = () => {
  const [showEmergencyModal, setShowEmergencyModal] = useState(false);
  const [emergencyMessage, setEmergencyMessage] = useState('');
  const [isEmergencyActive, setIsEmergencyActive] = useState(false);
  const [location, setLocation] = useState('Current Location');
  const pulseAnim = useRef(new Animated.Value(1)).current;

  const emergencyContacts: EmergencyContact[] = [
    {
      id: 'police',
      name: 'Police',
      number: '100',
      icon: 'shield',
      color: '#FF6B6B',
      description: 'Emergency police assistance',
      isQuickCall: true,
    },
    {
      id: 'ambulance',
      name: 'Ambulance',
      number: '108',
      icon: 'medical',
      color: '#4ECDC4',
      description: 'Medical emergency services',
      isQuickCall: true,
    },
    {
      id: 'fire',
      name: 'Fire Service',
      number: '101',
      icon: 'flame',
      color: '#FF9500',
      description: 'Fire and rescue services',
      isQuickCall: true,
    },
    {
      id: 'forest',
      name: 'Forest Service',
      number: '1800-180-5522',
      icon: 'leaf',
      color: '#34C759',
      description: 'Wildlife and forest emergencies',
    },
    {
      id: 'women',
      name: 'Women Helpline',
      number: '1091',
      icon: 'female',
      color: '#FF69B4',
      description: 'Women safety and support',
    },
    {
      id: 'child',
      name: 'Child Helpline',
      number: '1098',
      icon: 'people',
      color: '#FFD700',
      description: 'Child safety and protection',
    },
  ];

  const familyContacts: FamilyContact[] = [
    {
      id: '1',
      name: 'Mom',
      number: '+91 98765 43210',
      relationship: 'Mother',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=50&h=50&fit=crop',
    },
    {
      id: '2',
      name: 'Dad',
      number: '+91 98765 43211',
      relationship: 'Father',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop',
    },
    {
      id: '3',
      name: 'Sister',
      number: '+91 98765 43212',
      relationship: 'Sister',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50&h=50&fit=crop',
    },
    {
      id: '4',
      name: 'Emergency Contact',
      number: '+91 98765 43213',
      relationship: 'Friend',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=50&h=50&fit=crop',
    },
  ];

  const startPulseAnimation = () => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.2,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
      ])
    ).start();
  };

  const stopPulseAnimation = () => {
    pulseAnim.stopAnimation();
    pulseAnim.setValue(1);
  };

  const handleEmergencyCall = (contact: EmergencyContact) => {
    Alert.alert(
      'Emergency Call',
      `Calling ${contact.name} at ${contact.number}`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Call',
          style: 'destructive',
          onPress: () => {
            Linking.openURL(`tel:${contact.number}`);
          },
        },
      ]
    );
  };

  const handleFamilyCall = (contact: FamilyContact) => {
    Alert.alert(
      'Call Family',
      `Calling ${contact.name} (${contact.relationship})`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Call',
          style: 'default',
          onPress: () => {
            Linking.openURL(`tel:${contact.number}`);
          },
        },
      ]
    );
  };

  const handleQuickEmergency = () => {
    setShowEmergencyModal(true);
    setIsEmergencyActive(true);
    startPulseAnimation();
  };

  const sendEmergencyAlert = () => {
    const message = `🚨 EMERGENCY ALERT 🚨
    
Location: ${location}
Time: ${new Date().toLocaleString()}
Message: ${emergencyMessage || 'I need immediate help!'}

This is an automated emergency alert. Please respond immediately.`;

    // Send to police
    Linking.openURL(`sms:100&body=${encodeURIComponent(message)}`);
    
    // Send to family contacts
    familyContacts.forEach(contact => {
      Linking.openURL(`sms:${contact.number}&body=${encodeURIComponent(message)}`);
    });

    Alert.alert(
      'Emergency Alert Sent!',
      'Your location and emergency message have been sent to police and family contacts.',
      [
        {
          text: 'OK',
          onPress: () => {
            setShowEmergencyModal(false);
            setIsEmergencyActive(false);
            stopPulseAnimation();
            setEmergencyMessage('');
          },
        },
      ]
    );
  };

  const renderEmergencyContact = (contact: EmergencyContact) => (
    <TouchableOpacity
      key={contact.id}
      style={styles.emergencyCard}
      onPress={() => handleEmergencyCall(contact)}
    >
      <LinearGradient
        colors={[contact.color, contact.color + '80']}
        style={styles.emergencyCardGradient}
      >
        <View style={styles.emergencyIcon}>
          <Ionicons name={contact.icon as any} size={24} color="#FFFFFF" />
        </View>
        <View style={styles.emergencyInfo}>
          <Text style={styles.emergencyName}>{contact.name}</Text>
          <Text style={styles.emergencyNumber}>{contact.number}</Text>
          <Text style={styles.emergencyDescription}>{contact.description}</Text>
        </View>
        <TouchableOpacity style={styles.callButton}>
          <Ionicons name="call" size={20} color="#FFFFFF" />
        </TouchableOpacity>
      </LinearGradient>
    </TouchableOpacity>
  );

  const renderFamilyContact = (contact: FamilyContact) => (
    <TouchableOpacity
      key={contact.id}
      style={styles.familyCard}
      onPress={() => handleFamilyCall(contact)}
    >
      <Image source={{ uri: contact.avatar }} style={styles.familyAvatar} />
      <View style={styles.familyInfo}>
        <Text style={styles.familyName}>{contact.name}</Text>
        <Text style={styles.familyRelationship}>{contact.relationship}</Text>
        <Text style={styles.familyNumber}>{contact.number}</Text>
      </View>
      <TouchableOpacity style={styles.familyCallButton}>
        <Ionicons name="call" size={18} color="#667eea" />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1a1a2e" />
      
      {/* Header */}
      <View style={styles.header}>
        <SafeAreaView style={styles.headerContent}>
          <Text style={styles.headerTitle}>Emergency</Text>
          <Text style={styles.headerSubtitle}>Quick access to emergency services</Text>
        </SafeAreaView>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Quick Emergency Button */}
        <View style={styles.quickEmergencySection}>
          <Animated.View
            style={[
              styles.quickEmergencyButton,
              { transform: [{ scale: pulseAnim }] },
            ]}
          >
            <TouchableOpacity
              style={styles.emergencyButton}
              onPress={handleQuickEmergency}
            >
              <LinearGradient
                colors={['#FF0000', '#FF4444', '#FF6666']}
                style={styles.emergencyButtonGradient}
              >
                <Ionicons name="warning" size={32} color="#FFFFFF" />
                <Text style={styles.emergencyButtonText}>EMERGENCY</Text>
                <Text style={styles.emergencyButtonSubtext}>Tap for immediate help</Text>
              </LinearGradient>
            </TouchableOpacity>
          </Animated.View>
        </View>

        {/* Emergency Services */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Emergency Services</Text>
          <View style={styles.emergencyGrid}>
            {emergencyContacts.map(renderEmergencyContact)}
          </View>
        </View>

        {/* Family Contacts */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Family & Emergency Contacts</Text>
          <View style={styles.familyList}>
            {familyContacts.map(renderFamilyContact)}
          </View>
        </View>

        {/* Safety Tips */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Safety Tips</Text>
          <View style={styles.tipsContainer}>
            <View style={styles.tipCard}>
              <Ionicons name="location" size={20} color="#667eea" />
              <Text style={styles.tipText}>Keep your location services enabled</Text>
            </View>
            <View style={styles.tipCard}>
              <Ionicons name="phone-portrait" size={20} color="#667eea" />
              <Text style={styles.tipText}>Keep your phone charged and accessible</Text>
            </View>
            <View style={styles.tipCard}>
              <Ionicons name="people" size={20} color="#667eea" />
              <Text style={styles.tipText}>Share your travel plans with family</Text>
            </View>
            <View style={styles.tipCard}>
              <Ionicons name="shield-checkmark" size={20} color="#667eea" />
              <Text style={styles.tipText}>Know local emergency numbers</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Emergency Modal */}
      <Modal
        visible={showEmergencyModal}
        transparent
        animationType="slide"
        onRequestClose={() => {
          setShowEmergencyModal(false);
          setIsEmergencyActive(false);
          stopPulseAnimation();
        }}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.emergencyModal}>
            <View style={styles.modalHeader}>
              <Ionicons name="warning" size={32} color="#FF0000" />
              <Text style={styles.modalTitle}>Emergency Alert</Text>
            </View>
            
            <View style={styles.modalContent}>
              <Text style={styles.modalSubtitle}>
                Your location and emergency message will be sent to:
              </Text>
              
              <View style={styles.recipientsList}>
                <Text style={styles.recipientItem}>• Police (100)</Text>
                <Text style={styles.recipientItem}>• Family Contacts</Text>
                <Text style={styles.recipientItem}>• Emergency Services</Text>
              </View>

              <Text style={styles.locationText}>
                📍 Location: {location}
              </Text>

              <TextInput
                style={styles.messageInput}
                placeholder="Add emergency message (optional)..."
                placeholderTextColor="#999"
                value={emergencyMessage}
                onChangeText={setEmergencyMessage}
                multiline
                maxLength={200}
              />
            </View>

            <View style={styles.modalActions}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => {
                  setShowEmergencyModal(false);
                  setIsEmergencyActive(false);
                  stopPulseAnimation();
                }}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={styles.sendButton}
                onPress={sendEmergencyAlert}
              >
                <LinearGradient
                  colors={['#FF0000', '#FF4444']}
                  style={styles.sendButtonGradient}
                >
                  <Ionicons name="send" size={20} color="#FFFFFF" />
                  <Text style={styles.sendButtonText}>Send Alert</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Floating AI Button */}
      <FloatingAIButton />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f1419',
  },
  header: {
    backgroundColor: '#1A1F3A',
    paddingTop: 10,
    paddingBottom: 20,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  headerContent: {
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#B0B0B0',
    textAlign: 'center',
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  quickEmergencySection: {
    alignItems: 'center',
    marginVertical: 20,
  },
  quickEmergencyButton: {
    width: 200,
    height: 200,
  },
  emergencyButton: {
    width: '100%',
    height: '100%',
    borderRadius: 100,
    overflow: 'hidden',
  },
  emergencyButtonGradient: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#FF0000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 16,
  },
  emergencyButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
    marginTop: 8,
  },
  emergencyButtonSubtext: {
    fontSize: 12,
    color: '#FFFFFF',
    marginTop: 4,
    opacity: 0.9,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 16,
  },
  emergencyGrid: {
    gap: 12,
  },
  emergencyCard: {
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 8,
  },
  emergencyCardGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  emergencyIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  emergencyInfo: {
    flex: 1,
  },
  emergencyName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  emergencyNumber: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 2,
  },
  emergencyDescription: {
    fontSize: 12,
    color: '#FFFFFF',
    opacity: 0.8,
  },
  callButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  familyList: {
    gap: 12,
  },
  familyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a1a2e',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(102, 126, 234, 0.1)',
  },
  familyAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 16,
  },
  familyInfo: {
    flex: 1,
  },
  familyName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 2,
  },
  familyRelationship: {
    fontSize: 12,
    color: '#999',
    marginBottom: 4,
  },
  familyNumber: {
    fontSize: 14,
    color: '#B0B0B0',
  },
  familyCallButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(102, 126, 234, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  tipsContainer: {
    gap: 12,
  },
  tipCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a1a2e',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(102, 126, 234, 0.1)',
  },
  tipText: {
    fontSize: 14,
    color: '#E0E0E0',
    marginLeft: 12,
    flex: 1,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  emergencyModal: {
    backgroundColor: '#1a1a2e',
    borderRadius: 20,
    padding: 24,
    width: width * 0.9,
    maxWidth: 400,
    borderWidth: 2,
    borderColor: '#FF0000',
  },
  modalHeader: {
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FF0000',
    marginTop: 12,
  },
  modalContent: {
    marginBottom: 24,
  },
  modalSubtitle: {
    fontSize: 16,
    color: '#E0E0E0',
    textAlign: 'center',
    marginBottom: 16,
  },
  recipientsList: {
    backgroundColor: 'rgba(255, 0, 0, 0.1)',
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
  },
  recipientItem: {
    fontSize: 14,
    color: '#FF6666',
    marginBottom: 4,
  },
  locationText: {
    fontSize: 14,
    color: '#B0B0B0',
    textAlign: 'center',
    marginBottom: 16,
  },
  messageInput: {
    backgroundColor: '#2a2a3e',
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
    color: '#FFFFFF',
    borderWidth: 1,
    borderColor: 'rgba(102, 126, 234, 0.2)',
    textAlignVertical: 'top',
    minHeight: 80,
  },
  modalActions: {
    flexDirection: 'row',
    gap: 12,
  },
  cancelButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: '#333',
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  sendButton: {
    flex: 1,
    borderRadius: 8,
    overflow: 'hidden',
  },
  sendButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    gap: 8,
  },
  sendButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});

export default EmergencyScreen;