import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

const LoginScreen = () => {
  const navigation = useNavigation();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    walletAddress: '',
    blockchainNetwork: 'ethereum',
    walletType: 'metamask',
    biometricEnabled: false,
    twoFactorEnabled: false,
    nftTokenId: '',
    verificationMethod: 'password', // 'password', 'wallet', 'biometric', 'nft'
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showBlockchainSection, setShowBlockchainSection] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleLogin = () => {
    // Basic validation
    if (!formData.email || !formData.password) {
      Alert.alert('Missing Information', 'Please enter both email and password');
      return;
    }

    // Blockchain verification validation
    if (formData.verificationMethod === 'wallet' && !formData.walletAddress) {
      Alert.alert('Missing Information', 'Please enter your wallet address for blockchain verification');
      return;
    }

    if (formData.verificationMethod === 'nft' && !formData.nftTokenId) {
      Alert.alert('Missing Information', 'Please enter your NFT Token ID for blockchain verification');
      return;
    }

    // Simulate login process with blockchain verification
    const verificationMethod = formData.verificationMethod === 'password' ? 'Password' : 
                             formData.verificationMethod === 'wallet' ? 'Wallet' : 'NFT ID';
    
    Alert.alert('Success', `Login successful!\n\nVerification Method: ${verificationMethod}\nBlockchain Network: ${formData.blockchainNetwork.toUpperCase()}\nBiometric: ${formData.biometricEnabled ? 'Enabled' : 'Disabled'}\n2FA: ${formData.twoFactorEnabled ? 'Enabled' : 'Disabled'}`, [
      {
        text: 'OK',
        onPress: () => navigation.navigate('MainTabs' as never),
      },
    ]);
  };

  const handleForgotPassword = () => {
    Alert.alert('Forgot Password', 'Password reset instructions sent to your email');
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <SafeAreaView style={styles.headerSafeArea}>
          <View style={styles.headerContent}>
            <TouchableOpacity 
              style={styles.backButton}
              onPress={() => navigation.goBack()}
            >
              <Ionicons name="arrow-back" size={24} color="#F5F5DC" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Welcome Back!!!</Text>
            <View style={styles.placeholder} />
          </View>
        </SafeAreaView>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.formContainer}>
          <Text style={styles.title}>Sign In to Your Account</Text>
          <Text style={styles.subtitle}>
            Enter your credentials to access your Digital Tourist ID
          </Text>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Email Address</Text>
            <View style={styles.inputContainer}>
              <Ionicons name="mail-outline" size={20} color="#F5F5DC" style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                value={formData.email}
                onChangeText={(text) => handleInputChange('email', text)}
                placeholder="Enter your email"
                placeholderTextColor="#A4B3B6"
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Password</Text>
            <View style={styles.inputContainer}>
              <Ionicons name="lock-closed-outline" size={20} color="#F5F5DC" style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                value={formData.password}
                onChangeText={(text) => handleInputChange('password', text)}
                placeholder="Enter your password"
                placeholderTextColor="#A4B3B6"
                secureTextEntry={!showPassword}
              />
              <TouchableOpacity 
                style={styles.eyeButton}
                onPress={() => setShowPassword(!showPassword)}
              >
                <Ionicons 
                  name={showPassword ? "eye-off-outline" : "eye-outline"} 
                  size={20} 
                  color="#F5F5DC" 
                />
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity 
            style={styles.forgotPasswordButton}
            onPress={handleForgotPassword}
          >
            <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
          </TouchableOpacity>

          {/* Blockchain Verification Section */}
          <View style={styles.blockchainSection}>
            <View style={styles.blockchainHeader}>
              <Ionicons name="shield-checkmark" size={20} color="#F9B17A" />
              <Text style={styles.blockchainTitle}>Blockchain Verification</Text>
              <TouchableOpacity 
                style={styles.toggleButton}
                onPress={() => setShowBlockchainSection(!showBlockchainSection)}
              >
                <Ionicons 
                  name={showBlockchainSection ? "chevron-up" : "chevron-down"} 
                  size={20} 
                  color="#F9B17A" 
                />
              </TouchableOpacity>
            </View>

            {showBlockchainSection && (
              <View style={styles.blockchainContent}>
                {/* Verification Method Selection */}
                <View style={styles.inputGroup}>
                  <Text style={styles.label}>Verification Method</Text>
                  <View style={styles.methodSelector}>
                    <TouchableOpacity
                      style={[
                        styles.methodOption,
                        formData.verificationMethod === 'password' && styles.methodOptionSelected
                      ]}
                      onPress={() => handleInputChange('verificationMethod', 'password')}
                    >
                      <Ionicons name="key" size={16} color={formData.verificationMethod === 'password' ? '#2D3250' : '#F9B17A'} />
                      <Text style={[
                        styles.methodText,
                        formData.verificationMethod === 'password' && styles.methodTextSelected
                      ]}>
                        Password
                      </Text>
                    </TouchableOpacity>
                    
                    <TouchableOpacity
                      style={[
                        styles.methodOption,
                        formData.verificationMethod === 'wallet' && styles.methodOptionSelected
                      ]}
                      onPress={() => handleInputChange('verificationMethod', 'wallet')}
                    >
                      <Ionicons name="wallet" size={16} color={formData.verificationMethod === 'wallet' ? '#2D3250' : '#F9B17A'} />
                      <Text style={[
                        styles.methodText,
                        formData.verificationMethod === 'wallet' && styles.methodTextSelected
                      ]}>
                        Wallet
                      </Text>
                    </TouchableOpacity>
                    
                    <TouchableOpacity
                      style={[
                        styles.methodOption,
                        formData.verificationMethod === 'nft' && styles.methodOptionSelected
                      ]}
                      onPress={() => handleInputChange('verificationMethod', 'nft')}
                    >
                      <Ionicons name="diamond" size={16} color={formData.verificationMethod === 'nft' ? '#2D3250' : '#F9B17A'} />
                      <Text style={[
                        styles.methodText,
                        formData.verificationMethod === 'nft' && styles.methodTextSelected
                      ]}>
                        NFT ID
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>

                {/* Wallet Address (if wallet method selected) */}
                {formData.verificationMethod === 'wallet' && (
                  <View style={styles.inputGroup}>
                    <Text style={styles.label}>Wallet Address *</Text>
                    <View style={styles.inputContainer}>
                      <Ionicons name="wallet-outline" size={20} color="#F5F5DC" style={styles.inputIcon} />
                      <TextInput
                        style={styles.input}
                        value={formData.walletAddress}
                        onChangeText={(text) => handleInputChange('walletAddress', text)}
                        placeholder="0x..."
                        placeholderTextColor="#A4B3B6"
                        autoCapitalize="none"
                      />
                    </View>
                  </View>
                )}

                {/* NFT Token ID (if NFT method selected) */}
                {formData.verificationMethod === 'nft' && (
                  <View style={styles.inputGroup}>
                    <Text style={styles.label}>NFT Token ID *</Text>
                    <View style={styles.inputContainer}>
                      <Ionicons name="diamond-outline" size={20} color="#F5F5DC" style={styles.inputIcon} />
                      <TextInput
                        style={styles.input}
                        value={formData.nftTokenId}
                        onChangeText={(text) => handleInputChange('nftTokenId', text)}
                        placeholder="Enter your NFT Token ID"
                        placeholderTextColor="#A4B3B6"
                        autoCapitalize="none"
                      />
                    </View>
                  </View>
                )}

                {/* Blockchain Network Selection */}
                {(formData.verificationMethod === 'wallet' || formData.verificationMethod === 'nft') && (
                  <View style={styles.inputGroup}>
                    <Text style={styles.label}>Blockchain Network</Text>
                    <View style={styles.networkSelector}>
                      <TouchableOpacity
                        style={[
                          styles.networkOption,
                          formData.blockchainNetwork === 'ethereum' && styles.networkOptionSelected
                        ]}
                        onPress={() => handleInputChange('blockchainNetwork', 'ethereum')}
                      >
                        <Text style={[
                          styles.networkText,
                          formData.blockchainNetwork === 'ethereum' && styles.networkTextSelected
                        ]}>
                          Ethereum
                        </Text>
                      </TouchableOpacity>
                      
                      <TouchableOpacity
                        style={[
                          styles.networkOption,
                          formData.blockchainNetwork === 'polygon' && styles.networkOptionSelected
                        ]}
                        onPress={() => handleInputChange('blockchainNetwork', 'polygon')}
                      >
                        <Text style={[
                          styles.networkText,
                          formData.blockchainNetwork === 'polygon' && styles.networkTextSelected
                        ]}>
                          Polygon
                        </Text>
                      </TouchableOpacity>
                      
                      <TouchableOpacity
                        style={[
                          styles.networkOption,
                          formData.blockchainNetwork === 'bsc' && styles.networkOptionSelected
                        ]}
                        onPress={() => handleInputChange('blockchainNetwork', 'bsc')}
                      >
                        <Text style={[
                          styles.networkText,
                          formData.blockchainNetwork === 'bsc' && styles.networkTextSelected
                        ]}>
                          BSC
                        </Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                )}

                {/* Security Options */}
                <View style={styles.securityOptions}>
                  <TouchableOpacity 
                    style={styles.securityOption}
                    onPress={() => handleInputChange('biometricEnabled', !formData.biometricEnabled)}
                  >
                    <Ionicons 
                      name={formData.biometricEnabled ? "checkmark-circle" : "ellipse-outline"} 
                      size={20} 
                      color={formData.biometricEnabled ? "#4CAF50" : "#676F9D"} 
                    />
                    <Text style={styles.securityText}>Enable Biometric Authentication</Text>
                  </TouchableOpacity>
                  
                  <TouchableOpacity 
                    style={styles.securityOption}
                    onPress={() => handleInputChange('twoFactorEnabled', !formData.twoFactorEnabled)}
                  >
                    <Ionicons 
                      name={formData.twoFactorEnabled ? "checkmark-circle" : "ellipse-outline"} 
                      size={20} 
                      color={formData.twoFactorEnabled ? "#4CAF50" : "#676F9D"} 
                    />
                    <Text style={styles.securityText}>Enable 2FA</Text>
                  </TouchableOpacity>
                </View>

                {/* Verification Status */}
                <View style={styles.verificationStatus}>
                  <View style={styles.statusIndicator}>
                    <Ionicons name="shield-checkmark" size={16} color="#4CAF50" />
                    <Text style={styles.statusText}>Blockchain Verification Active</Text>
                  </View>
                </View>
              </View>
            )}
          </View>

          <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
            <Text style={styles.loginButtonText}>Sign In</Text>
          </TouchableOpacity>

          <View style={styles.divider}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>or</Text>
            <View style={styles.dividerLine} />
          </View>

          <TouchableOpacity 
            style={styles.registerButton}
            onPress={() => navigation.navigate('Registration' as never)}
          >
            <Text style={styles.registerButtonText}>Create New Account</Text>
          </TouchableOpacity>

        </View>
      </ScrollView>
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
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  headerSafeArea: {
    paddingTop: 20,
    paddingHorizontal: 20,
    paddingBottom: 10,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#2D3250',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: '700',
    color: '#F5F5DC',
    textAlign: 'center',
    letterSpacing: -0.5,
  },
  placeholder: {
    width: 40,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  formContainer: {
    paddingTop: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#F5F5DC',
    textAlign: 'center',
    marginBottom: 8,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 16,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 32,
    lineHeight: 24,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#424769',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#676F9D',
    paddingHorizontal: 16,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    paddingVertical: 14,
    fontSize: 16,
    color: '#FFFFFF',
  },
  eyeButton: {
    padding: 4,
  },
  forgotPasswordButton: {
    alignSelf: 'flex-end',
    marginBottom: 24,
  },
  forgotPasswordText: {
    fontSize: 14,
    color: '#F5F5DC',
    fontWeight: '600',
  },
  loginButton: {
    backgroundColor: '#F9B17A',
    borderRadius: 16,
    paddingVertical: 18,
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: '#F9B17A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  loginButtonText: {
    color: '#2D3250',
    fontSize: 16,
    fontWeight: '700',
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#676F9D',
  },
  dividerText: {
    fontSize: 14,
    color: '#F5F5DC',
    marginHorizontal: 16,
  },
  registerButton: {
    backgroundColor: '#424769',
    borderRadius: 16,
    paddingVertical: 18,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#676F9D',
    marginBottom: 16,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  registerButtonText: {
    color: '#F5F5DC',
    fontSize: 16,
    fontWeight: '700',
  },
  // Blockchain Section Styles
  blockchainSection: {
    backgroundColor: '#424769',
    borderRadius: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#676F9D',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  blockchainHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#676F9D',
  },
  blockchainTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#F9B17A',
    marginLeft: 8,
    flex: 1,
  },
  toggleButton: {
    padding: 4,
  },
  blockchainContent: {
    padding: 16,
  },
  // Method Selector Styles
  methodSelector: {
    flexDirection: 'row',
    gap: 8,
  },
  methodOption: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: '#676F9D',
    backgroundColor: '#2D3250',
  },
  methodOptionSelected: {
    backgroundColor: '#F9B17A',
    borderColor: '#F9B17A',
  },
  methodText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#F9B17A',
    marginLeft: 6,
  },
  methodTextSelected: {
    color: '#2D3250',
    fontWeight: '600',
  },
  // Network Selector Styles
  networkSelector: {
    flexDirection: 'row',
    gap: 8,
  },
  networkOption: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#676F9D',
    backgroundColor: '#2D3250',
    alignItems: 'center',
  },
  networkOptionSelected: {
    backgroundColor: '#F9B17A',
    borderColor: '#F9B17A',
  },
  networkText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#F9B17A',
  },
  networkTextSelected: {
    color: '#2D3250',
    fontWeight: '600',
  },
  // Security Options Styles
  securityOptions: {
    marginTop: 16,
    gap: 12,
  },
  securityOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  securityText: {
    fontSize: 14,
    color: '#FFFFFF',
    marginLeft: 12,
    fontWeight: '500',
  },
  // Verification Status Styles
  verificationStatus: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#676F9D',
  },
  statusIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusText: {
    fontSize: 14,
    color: '#4CAF50',
    marginLeft: 8,
    fontWeight: '600',
  },
});

export default LoginScreen;
