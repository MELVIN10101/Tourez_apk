import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
  Alert,
  Dimensions,
  Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import * as ImagePicker from 'expo-image-picker';
import * as DocumentPicker from 'expo-document-picker';
import DateTimePicker from '@react-native-community/datetimepicker';

const { width } = Dimensions.get('window');

const RegistrationScreen = () => {
  const navigation = useNavigation();
  const [formData, setFormData] = useState({
    fullName: '',
    dob: new Date(),
    idNumber: '',
    profilePhoto: null,
    mobileNumber: '',
    email: '',
    emergencyContact1Name: '',
    emergencyContact1Number: '',
    emergencyContact2Name: '',
    emergencyContact2Number: '',
    walletAddress: '',
    blockchainNetwork: 'ethereum',
    verificationStatus: 'pending',
    nftTokenId: '',
    walletType: 'metamask',
    gasFee: '',
    transactionHash: '',
    blockNumber: '',
    contractAddress: '',
    tokenStandard: 'ERC-721',
    verificationScore: 0,
    kycStatus: 'pending',
    biometricHash: '',
    documentHash: '',
    consent1: false,
    consent2: false,
    consent3: false,
  });

  const [uploadedDocument, setUploadedDocument] = useState(null);
  const [showDatePicker, setShowDatePicker] = useState(false);

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      handleInputChange('profilePhoto', result.assets[0].uri);
    }
  };

  const pickDocument = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: ['image/*', 'application/pdf'],
        copyToCacheDirectory: true,
      });

      if (!result.canceled) {
        setUploadedDocument(result.assets[0]);
        Alert.alert('Document Uploaded', `Successfully uploaded: ${result.assets[0].name}`);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to pick document');
    }
  };

  const onDateChange = (event: any, selectedDate?: Date) => {
    setShowDatePicker(false);
    if (selectedDate) {
      handleInputChange('dob', selectedDate);
    }
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const handleSubmit = () => {
    if (!formData.consent1 || !formData.consent2 || !formData.consent3) {
      Alert.alert('Consent Required', 'Please accept all terms and conditions including blockchain verification consent');
      return;
    }

    if (!formData.walletAddress.trim()) {
      Alert.alert('Wallet Required', 'Please enter your wallet address for blockchain verification');
      return;
    }

    Alert.alert('Success', 'Digital Tourist ID with blockchain verification created successfully!');
    navigation.goBack();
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
            <Text style={styles.headerTitle}>Create Digital Tourist ID</Text>
            <View style={styles.placeholder} />
          </View>
        </SafeAreaView>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Document Upload Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Identity Document</Text>
          {uploadedDocument ? (
            <View style={styles.documentPreview}>
              <View style={styles.documentIcon}>
                <Ionicons name="document-text" size={32} color="#66A1BC" />
              </View>
              <View style={styles.documentInfo}>
                <Text style={styles.documentName}>{uploadedDocument.name}</Text>
                <Text style={styles.documentSize}>
                  {(uploadedDocument.size / 1024).toFixed(1)} KB
                </Text>
              </View>
              <TouchableOpacity 
                style={styles.changeDocumentButton}
                onPress={pickDocument}
              >
                <Ionicons name="refresh" size={20} color="#F5F5DC" />
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity style={styles.uploadButton} onPress={pickDocument}>
              <Ionicons name="cloud-upload-outline" size={32} color="#F5F5DC" />
              <Text style={styles.uploadText}>Upload Aadhaar/Passport</Text>
              <Text style={styles.uploadSubtext}>Tap to select file</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Personal Information */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Personal Information</Text>
          
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Full Name *</Text>
            <TextInput
              style={styles.input}
              value={formData.fullName}
              onChangeText={(text) => handleInputChange('fullName', text)}
              placeholder="Enter your full name"
              placeholderTextColor="#999"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Date of Birth *</Text>
            <TouchableOpacity 
              style={styles.dateInput}
              onPress={() => setShowDatePicker(true)}
            >
              <Text style={styles.dateText}>
                {formatDate(formData.dob)}
              </Text>
              <Ionicons name="calendar-outline" size={20} color="#F5F5DC" />
            </TouchableOpacity>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>ID Number *</Text>
            <TextInput
              style={styles.input}
              value={formData.idNumber}
              onChangeText={(text) => handleInputChange('idNumber', text)}
              placeholder="Enter Aadhaar/Passport number"
              placeholderTextColor="#999"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Profile Photo *</Text>
            <TouchableOpacity style={styles.photoContainer} onPress={pickImage}>
              {formData.profilePhoto ? (
                <Image source={{ uri: formData.profilePhoto }} style={styles.profileImage} />
              ) : (
                <View style={styles.photoPlaceholder}>
                  <Ionicons name="camera-outline" size={32} color="#F5F5DC" />
                  <Text style={styles.photoText}>Tap to add photo</Text>
                </View>
              )}
            </TouchableOpacity>
          </View>
        </View>

        {/* Contact Information */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Contact Information</Text>
          
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Mobile Number *</Text>
            <TextInput
              style={styles.input}
              value={formData.mobileNumber}
              onChangeText={(text) => handleInputChange('mobileNumber', text)}
              placeholder="Enter 10-digit mobile number"
              placeholderTextColor="#999"
              keyboardType="phone-pad"
              maxLength={10}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Email ID (Optional)</Text>
            <TextInput
              style={styles.input}
              value={formData.email}
              onChangeText={(text) => handleInputChange('email', text)}
              placeholder="Enter email address"
              placeholderTextColor="#999"
              keyboardType="email-address"
            />
          </View>
        </View>

        {/* Emergency Contacts */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Emergency Contacts</Text>
          
          {/* Emergency Contact 1 */}
          <View style={styles.emergencyContactCard}>
            <View style={styles.contactHeader}>
              <Ionicons name="person" size={20} color="#F5F5DC" />
              <Text style={styles.contactTitle}>Primary Emergency Contact</Text>
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Full Name *</Text>
              <TextInput
                style={styles.input}
                value={formData.emergencyContact1Name}
                onChangeText={(text) => handleInputChange('emergencyContact1Name', text)}
                placeholder="Enter full name"
                placeholderTextColor="#999"
              />
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Phone Number *</Text>
              <TextInput
                style={styles.input}
                value={formData.emergencyContact1Number}
                onChangeText={(text) => handleInputChange('emergencyContact1Number', text)}
                placeholder="Enter phone number"
                placeholderTextColor="#999"
                keyboardType="phone-pad"
              />
            </View>
          </View>

          {/* Emergency Contact 2 */}
          <View style={styles.emergencyContactCard}>
            <View style={styles.contactHeader}>
              <Ionicons name="people" size={20} color="#F5F5DC" />
              <Text style={styles.contactTitle}>Secondary Emergency Contact</Text>
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Full Name *</Text>
              <TextInput
                style={styles.input}
                value={formData.emergencyContact2Name}
                onChangeText={(text) => handleInputChange('emergencyContact2Name', text)}
                placeholder="Enter full name"
                placeholderTextColor="#999"
              />
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Phone Number *</Text>
              <TextInput
                style={styles.input}
                value={formData.emergencyContact2Number}
                onChangeText={(text) => handleInputChange('emergencyContact2Number', text)}
                placeholder="Enter phone number"
                placeholderTextColor="#999"
                keyboardType="phone-pad"
              />
            </View>
          </View>
        </View>

        {/* Blockchain Verification Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Blockchain Verification</Text>
          
          <View style={styles.blockchainCard}>
            <View style={styles.blockchainHeader}>
              <Ionicons name="shield-checkmark" size={24} color="#F9B17A" />
              <Text style={styles.blockchainTitle}>Digital Identity Verification</Text>
            </View>
            
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Wallet Type *</Text>
              <View style={styles.walletTypeSelector}>
                <TouchableOpacity
                  style={[
                    styles.walletTypeOption,
                    formData.walletType === 'metamask' && styles.walletTypeOptionSelected
                  ]}
                  onPress={() => handleInputChange('walletType', 'metamask')}
                >
                  <Ionicons name="logo-bitcoin" size={20} color={formData.walletType === 'metamask' ? '#2D3250' : '#F9B17A'} />
                  <Text style={[
                    styles.walletTypeText,
                    formData.walletType === 'metamask' && styles.walletTypeTextSelected
                  ]}>
                    MetaMask
                  </Text>
                </TouchableOpacity>
                
                <TouchableOpacity
                  style={[
                    styles.walletTypeOption,
                    formData.walletType === 'walletconnect' && styles.walletTypeOptionSelected
                  ]}
                  onPress={() => handleInputChange('walletType', 'walletconnect')}
                >
                  <Ionicons name="link" size={20} color={formData.walletType === 'walletconnect' ? '#2D3250' : '#F9B17A'} />
                  <Text style={[
                    styles.walletTypeText,
                    formData.walletType === 'walletconnect' && styles.walletTypeTextSelected
                  ]}>
                    WalletConnect
                  </Text>
                </TouchableOpacity>
                
                <TouchableOpacity
                  style={[
                    styles.walletTypeOption,
                    formData.walletType === 'coinbase' && styles.walletTypeOptionSelected
                  ]}
                  onPress={() => handleInputChange('walletType', 'coinbase')}
                >
                  <Ionicons name="logo-bitcoin" size={20} color={formData.walletType === 'coinbase' ? '#2D3250' : '#F9B17A'} />
                  <Text style={[
                    styles.walletTypeText,
                    formData.walletType === 'coinbase' && styles.walletTypeTextSelected
                  ]}>
                    Coinbase
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Wallet Address *</Text>
              <TextInput
                style={styles.input}
                value={formData.walletAddress}
                onChangeText={(text) => handleInputChange('walletAddress', text)}
                placeholder="0x..."
                placeholderTextColor="#999"
                autoCapitalize="none"
                autoCorrect={false}
              />
              <Text style={styles.inputHint}>
                Connect your crypto wallet for identity verification
              </Text>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Blockchain Network *</Text>
              <View style={styles.networkSelector}>
                <TouchableOpacity
                  style={[
                    styles.networkOption,
                    formData.blockchainNetwork === 'ethereum' && styles.networkOptionSelected
                  ]}
                  onPress={() => handleInputChange('blockchainNetwork', 'ethereum')}
                >
                  <Ionicons name="diamond" size={20} color={formData.blockchainNetwork === 'ethereum' ? '#2D3250' : '#F9B17A'} />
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
                  <Ionicons name="logo-bitcoin" size={20} color={formData.blockchainNetwork === 'polygon' ? '#2D3250' : '#F9B17A'} />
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
                  <Ionicons name="logo-bitcoin" size={20} color={formData.blockchainNetwork === 'bsc' ? '#2D3250' : '#F9B17A'} />
                  <Text style={[
                    styles.networkText,
                    formData.blockchainNetwork === 'bsc' && styles.networkTextSelected
                  ]}>
                    BSC
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Blockchain Metrics */}
            <View style={styles.metricsContainer}>
              <Text style={styles.metricsTitle}>Blockchain Metrics</Text>
              
              <View style={styles.metricsGrid}>
                <View style={styles.metricItem}>
                  <Text style={styles.metricLabel}>Gas Fee (ETH)</Text>
                  <TextInput
                    style={styles.metricInput}
                    value={formData.gasFee}
                    onChangeText={(text) => handleInputChange('gasFee', text)}
                    placeholder="0.001"
                    placeholderTextColor="#999"
                    keyboardType="numeric"
                  />
                </View>
                
                <View style={styles.metricItem}>
                  <Text style={styles.metricLabel}>Token Standard</Text>
                  <View style={styles.tokenStandardSelector}>
                    <TouchableOpacity
                      style={[
                        styles.tokenOption,
                        formData.tokenStandard === 'ERC-721' && styles.tokenOptionSelected
                      ]}
                      onPress={() => handleInputChange('tokenStandard', 'ERC-721')}
                    >
                      <Text style={[
                        styles.tokenText,
                        formData.tokenStandard === 'ERC-721' && styles.tokenTextSelected
                      ]}>
                        ERC-721
                      </Text>
                    </TouchableOpacity>
                    
                    <TouchableOpacity
                      style={[
                        styles.tokenOption,
                        formData.tokenStandard === 'ERC-1155' && styles.tokenOptionSelected
                      ]}
                      onPress={() => handleInputChange('tokenStandard', 'ERC-1155')}
                    >
                      <Text style={[
                        styles.tokenText,
                        formData.tokenStandard === 'ERC-1155' && styles.tokenTextSelected
                      ]}>
                        ERC-1155
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.label}>Contract Address</Text>
                <TextInput
                  style={styles.input}
                  value={formData.contractAddress}
                  onChangeText={(text) => handleInputChange('contractAddress', text)}
                  placeholder="0x..."
                  placeholderTextColor="#999"
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.label}>Transaction Hash</Text>
                <TextInput
                  style={styles.input}
                  value={formData.transactionHash}
                  onChangeText={(text) => handleInputChange('transactionHash', text)}
                  placeholder="0x..."
                  placeholderTextColor="#999"
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.label}>Block Number</Text>
                <TextInput
                  style={styles.input}
                  value={formData.blockNumber}
                  onChangeText={(text) => handleInputChange('blockNumber', text)}
                  placeholder="12345678"
                  placeholderTextColor="#999"
                  keyboardType="numeric"
                />
              </View>
            </View>

            {/* Verification Status */}
            <View style={styles.verificationStatus}>
              <View style={styles.statusIndicator}>
                <Ionicons 
                  name={formData.verificationStatus === 'verified' ? 'checkmark-circle' : 'time'} 
                  size={20} 
                  color={formData.verificationStatus === 'verified' ? '#4CAF50' : '#F9B17A'} 
                />
                <Text style={styles.statusText}>
                  Status: {formData.verificationStatus === 'verified' ? 'Verified' : 'Pending Verification'}
                </Text>
              </View>
              
              <View style={styles.verificationMetrics}>
                <View style={styles.verificationItem}>
                  <Text style={styles.verificationLabel}>Verification Score</Text>
                  <Text style={styles.verificationValue}>{formData.verificationScore}/100</Text>
                </View>
                
                <View style={styles.verificationItem}>
                  <Text style={styles.verificationLabel}>KYC Status</Text>
                  <Text style={[
                    styles.verificationValue,
                    { color: formData.kycStatus === 'verified' ? '#4CAF50' : '#F9B17A' }
                  ]}>
                    {formData.kycStatus === 'verified' ? 'Verified' : 'Pending'}
                  </Text>
                </View>
              </View>
            </View>

            <TouchableOpacity style={styles.verifyButton}>
              <Ionicons name="scan" size={20} color="#2D3250" />
              <Text style={styles.verifyButtonText}>Verify Identity on Blockchain</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.nftInfo}>
            <View style={styles.nftHeader}>
              <Ionicons name="images" size={20} color="#F9B17A" />
              <Text style={styles.nftTitle}>NFT Digital Tourist ID</Text>
            </View>
            <Text style={styles.nftDescription}>
              Your verified identity will be minted as an NFT on the blockchain, 
              providing tamper-proof verification for travel authorities.
            </Text>
            
            {formData.nftTokenId && (
              <View style={styles.nftDetails}>
                <Text style={styles.nftLabel}>NFT Token ID:</Text>
                <Text style={styles.nftValue}>{formData.nftTokenId}</Text>
              </View>
            )}
          </View>
        </View>

        {/* Consent Checkboxes */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Terms & Conditions</Text>
          
          <TouchableOpacity 
            style={styles.checkboxContainer}
            onPress={() => handleInputChange('consent1', !formData.consent1)}
          >
            <View style={[styles.checkbox, formData.consent1 && styles.checkboxChecked]}>
              {formData.consent1 && <Ionicons name="checkmark" size={16} color="#FFFFFF" />}
            </View>
            <Text style={styles.checkboxText}>
              I agree to the Terms of Service and Privacy Policy
            </Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.checkboxContainer}
            onPress={() => handleInputChange('consent2', !formData.consent2)}
          >
            <View style={[styles.checkbox, formData.consent2 && styles.checkboxChecked]}>
              {formData.consent2 && <Ionicons name="checkmark" size={16} color="#FFFFFF" />}
            </View>
            <Text style={styles.checkboxText}>
              I consent to data processing for tourist ID creation
            </Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.checkboxContainer}
            onPress={() => handleInputChange('consent3', !formData.consent3)}
          >
            <View style={[styles.checkbox, formData.consent3 && styles.checkboxChecked]}>
              {formData.consent3 && <Ionicons name="checkmark" size={16} color="#FFFFFF" />}
            </View>
            <Text style={styles.checkboxText}>
              I consent to blockchain verification and NFT minting of my digital identity
            </Text>
          </TouchableOpacity>
        </View>

        {/* Submit Button */}
        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitButtonText}>Create Digital Tourist ID</Text>
        </TouchableOpacity>

        <View style={styles.bottomSpacing} />
      </ScrollView>

      {/* Date Picker Modal */}
      {showDatePicker && (
        <Modal
          transparent={true}
          animationType="slide"
          visible={showDatePicker}
          onRequestClose={() => setShowDatePicker(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Select Date of Birth</Text>
                <TouchableOpacity 
                  style={styles.modalCloseButton}
                  onPress={() => setShowDatePicker(false)}
                >
                  <Ionicons name="close" size={24} color="#FFFFFF" />
                </TouchableOpacity>
              </View>
              <DateTimePicker
                value={formData.dob}
                mode="date"
                display="default"
                onChange={onDateChange}
                maximumDate={new Date()}
                minimumDate={new Date(1900, 0, 1)}
              />
            </View>
          </View>
        </Modal>
      )}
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
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  headerTitle: {
    fontSize: 20,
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
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#F5F5DC',
    marginBottom: 20,
    textAlign: 'center',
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
  input: {
    backgroundColor: '#424769',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 16,
    fontSize: 16,
    color: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#676F9D',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  uploadButton: {
    backgroundColor: '#424769',
    borderRadius: 16,
    padding: 32,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#676F9D',
    borderStyle: 'dashed',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  uploadText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#F5F5DC',
    marginTop: 12,
    marginBottom: 4,
  },
  uploadSubtext: {
    fontSize: 12,
    color: '#FFFFFF',
  },
  documentPreview: {
    backgroundColor: '#424769',
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
    borderWidth: 1,
    borderColor: '#676F9D',
  },
  documentIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#676F9D',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  documentInfo: {
    flex: 1,
  },
  documentName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  documentSize: {
    fontSize: 12,
    color: '#F5F5DC',
  },
  changeDocumentButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#676F9D',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dateInput: {
    backgroundColor: '#424769',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#676F9D',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  dateText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '500',
  },
  dateTextFilled: {
    color: '#FFFFFF',
  },
  dateTextPlaceholder: {
    color: '#F5F5DC',
  },
  photoContainer: {
    alignItems: 'center',
  },
  photoPlaceholder: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#424769',
    borderWidth: 2,
    borderColor: '#676F9D',
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },
  photoText: {
    fontSize: 12,
    color: '#F5F5DC',
    marginTop: 8,
    fontWeight: '500',
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#676F9D',
    backgroundColor: '#424769',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    marginTop: 2,
  },
  checkboxChecked: {
    backgroundColor: '#F9B17A',
    borderColor: '#F9B17A',
  },
  checkboxText: {
    flex: 1,
    fontSize: 14,
    color: '#FFFFFF',
    lineHeight: 20,
    fontWeight: '500',
  },
  submitButton: {
    backgroundColor: '#F9B17A',
    borderRadius: 12,
    paddingVertical: 18,
    alignItems: 'center',
    marginTop: 24,
    shadowColor: '#F9B17A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  submitButtonText: {
    color: '#2D3250',
    fontSize: 16,
    fontWeight: '700',
  },
  bottomSpacing: {
    height: 40,
  },
  emergencyContactCard: {
    backgroundColor: '#424769',
    borderRadius: 16,
    padding: 24,
    marginBottom: 20,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
    borderWidth: 1,
    borderColor: '#676F9D',
  },
  contactHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#676F9D',
  },
  contactTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginLeft: 8,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#424769',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    maxHeight: '50%',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#676F9D',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  modalCloseButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#676F9D',
    justifyContent: 'center',
    alignItems: 'center',
  },
  // Blockchain Verification Styles
  blockchainCard: {
    backgroundColor: '#424769',
    borderRadius: 16,
    padding: 24,
    marginBottom: 20,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
    borderWidth: 1,
    borderColor: '#676F9D',
  },
  blockchainHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#676F9D',
  },
  blockchainTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
    marginLeft: 12,
  },
  inputHint: {
    fontSize: 12,
    color: '#F5F5DC',
    marginTop: 8,
    fontStyle: 'italic',
  },
  networkSelector: {
    flexDirection: 'row',
    gap: 8,
  },
  networkOption: {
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
  networkOptionSelected: {
    backgroundColor: '#F9B17A',
    borderColor: '#F9B17A',
  },
  networkText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#F9B17A',
    marginLeft: 8,
  },
  networkTextSelected: {
    color: '#2D3250',
    fontWeight: '600',
  },
  verificationStatus: {
    marginTop: 16,
    padding: 12,
    backgroundColor: '#2D3250',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#676F9D',
  },
  statusIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusText: {
    fontSize: 14,
    color: '#FFFFFF',
    marginLeft: 8,
    fontWeight: '500',
  },
  verifyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F9B17A',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginTop: 16,
    shadowColor: '#F9B17A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 2,
  },
  verifyButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2D3250',
    marginLeft: 8,
  },
  nftInfo: {
    backgroundColor: '#2D3250',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#676F9D',
  },
  nftHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  nftTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginLeft: 8,
  },
  nftDescription: {
    fontSize: 14,
    color: '#F5F5DC',
    lineHeight: 20,
    marginBottom: 12,
  },
  nftDetails: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
    backgroundColor: '#424769',
    borderRadius: 6,
  },
  nftLabel: {
    fontSize: 12,
    color: '#F9B17A',
    fontWeight: '500',
    marginRight: 8,
  },
  nftValue: {
    fontSize: 12,
    color: '#FFFFFF',
    fontWeight: '600',
    fontFamily: 'monospace',
  },
  // Wallet Type Selector Styles
  walletTypeSelector: {
    flexDirection: 'row',
    gap: 8,
  },
  walletTypeOption: {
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
  walletTypeOptionSelected: {
    backgroundColor: '#F9B17A',
    borderColor: '#F9B17A',
  },
  walletTypeText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#F9B17A',
    marginLeft: 8,
  },
  walletTypeTextSelected: {
    color: '#2D3250',
    fontWeight: '600',
  },
  // Blockchain Metrics Styles
  metricsContainer: {
    backgroundColor: '#2D3250',
    borderRadius: 12,
    padding: 16,
    marginTop: 16,
    borderWidth: 1,
    borderColor: '#676F9D',
  },
  metricsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#F9B17A',
    marginBottom: 16,
  },
  metricsGrid: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  metricItem: {
    flex: 1,
  },
  metricLabel: {
    fontSize: 12,
    color: '#F5F5DC',
    marginBottom: 8,
    fontWeight: '500',
  },
  metricInput: {
    backgroundColor: '#424769',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#676F9D',
  },
  // Token Standard Selector
  tokenStandardSelector: {
    flexDirection: 'row',
    gap: 8,
  },
  tokenOption: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#676F9D',
    backgroundColor: '#424769',
    alignItems: 'center',
  },
  tokenOptionSelected: {
    backgroundColor: '#F9B17A',
    borderColor: '#F9B17A',
  },
  tokenText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#F9B17A',
  },
  tokenTextSelected: {
    color: '#2D3250',
    fontWeight: '600',
  },
  // Verification Metrics
  verificationMetrics: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#676F9D',
  },
  verificationItem: {
    alignItems: 'center',
  },
  verificationLabel: {
    fontSize: 12,
    color: '#F5F5DC',
    marginBottom: 4,
  },
  verificationValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});

export default RegistrationScreen;
