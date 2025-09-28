import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

const { width, height } = Dimensions.get('window');

const AuthScreen = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
        <SafeAreaView style={styles.safeArea}>
          <View style={styles.content}>
            {/* Header Section */}
            <View style={styles.headerSection}>
              <View style={styles.logoContainer}>
                <View style={styles.logoCircle}>
                  <Ionicons name="airplane" size={40} color="#FFFFFF" />
                </View>
              </View>
              <Text style={styles.welcomeTitle}>Welcome to Tourez</Text>
              <Text style={styles.welcomeSubtitle}>
                Your gateway to amazing travel experiences
              </Text>
            </View>

            {/* Auth Options */}
            <View style={styles.authOptions}>
              <TouchableOpacity 
                style={styles.authButton}
                onPress={() => navigation.navigate('Registration' as never)}
              >
                <View style={styles.buttonGradient}>
                  <View style={styles.buttonContent}>
                    <View style={styles.buttonIcon}>
                      <Ionicons name="person-add" size={24} color="#2D3250" />
                    </View>
                    <View style={styles.buttonTextContainer}>
                      <Text style={styles.buttonTitle}>Create Account</Text>
                      <Text style={styles.buttonSubtitle}>
                        Register for your Digital Tourist ID
                      </Text>
                    </View>
                    <Ionicons name="arrow-forward" size={20} color="#2D3250" />
                  </View>
                </View>
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.authButton}
                onPress={() => navigation.navigate('Login' as never)}
              >
                <View style={styles.loginButton}>
                  <View style={styles.buttonContent}>
                    <View style={styles.buttonIcon}>
                      <Ionicons name="log-in" size={24} color="#F5F5DC" />
                    </View>
                    <View style={styles.buttonTextContainer}>
                      <Text style={styles.loginButtonTitle}>Sign In</Text>
                      <Text style={styles.loginButtonSubtitle}>
                        Access your existing account
                      </Text>
                    </View>
                    <Ionicons name="arrow-forward" size={20} color="#F5F5DC" />
                  </View>
                </View>
              </TouchableOpacity>
            </View>

            {/* Features Section */}
            <View style={styles.featuresSection}>
              <Text style={styles.featuresTitle}>Why Choose Tourez?</Text>
              <View style={styles.featuresList}>
                <View style={styles.featureItem}>
                  <Ionicons name="shield-checkmark" size={20} color="#F5F5DC" />
                  <Text style={styles.featureText}>Secure Digital ID</Text>
                </View>
                <View style={styles.featureItem}>
                  <Ionicons name="map" size={20} color="#F5F5DC" />
                  <Text style={styles.featureText}>Smart Trip Planning</Text>
                </View>
                <View style={styles.featureItem}>
                  <Ionicons name="people" size={20} color="#F5F5DC" />
                  <Text style={styles.featureText}>Community Features</Text>
                </View>
                <View style={styles.featureItem}>
                  <Ionicons name="call" size={20} color="#F5F5DC" />
                  <Text style={styles.featureText}>24/7 Emergency Support</Text>
                </View>
              </View>
            </View>

            {/* Guest Access */}
            <View style={styles.guestSection}>
              <Text style={styles.guestText}>Want to explore first?</Text>
              <TouchableOpacity 
                style={styles.guestButton}
                onPress={() => navigation.navigate('MainTabs' as never)}
              >
                <Text style={styles.guestButtonText}>Continue as Guest</Text>
              </TouchableOpacity>
            </View>
          </View>
        </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2D3250',
  },
  safeArea: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'space-between',
  },
  headerSection: {
    alignItems: 'center',
    paddingTop: 40,
  },
  logoContainer: {
    marginBottom: 24,
  },
  logoCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#424769',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  welcomeTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#F5F5DC',
    textAlign: 'center',
    marginBottom: 8,
    letterSpacing: -0.5,
  },
  welcomeSubtitle: {
    fontSize: 16,
    color: '#FFFFFF',
    textAlign: 'center',
    lineHeight: 24,
  },
  authOptions: {
    gap: 16,
  },
  authButton: {
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  buttonGradient: {
    padding: 20,
    backgroundColor: '#F9B17A',
  },
  loginButton: {
    backgroundColor: '#424769',
    padding: 20,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#676F9D',
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  buttonIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(45, 50, 80, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonTextContainer: {
    flex: 1,
  },
  buttonTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2D3250',
    marginBottom: 4,
  },
  buttonSubtitle: {
    fontSize: 14,
    color: '#2D3250',
  },
  loginButtonTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  loginButtonSubtitle: {
    fontSize: 14,
    color: '#F5F5DC',
  },
  featuresSection: {
    paddingVertical: 24,
  },
  featuresTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#F5F5DC',
    textAlign: 'center',
    marginBottom: 20,
  },
  featuresList: {
    gap: 12,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 8,
  },
  featureText: {
    fontSize: 14,
    color: '#FFFFFF',
    fontWeight: '500',
  },
  guestSection: {
    alignItems: 'center',
    paddingBottom: 20,
  },
  guestText: {
    fontSize: 14,
    color: '#F5F5DC',
    marginBottom: 12,
  },
  guestButton: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#676F9D',
    backgroundColor: '#424769',
  },
  guestButtonText: {
    fontSize: 14,
    color: '#F5F5DC',
    fontWeight: '600',
  },
});

export default AuthScreen;
