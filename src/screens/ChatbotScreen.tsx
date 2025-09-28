import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  Animated,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { aiService } from '../services/AIService';

const { width, height } = Dimensions.get('window');

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
  hasImage?: boolean;
  imageUrl?: string;
  actionButtons?: string[];
  suggestions?: string[];
}

const ChatbotScreen = () => {
  const navigation = useNavigation();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hi! I'm your AI travel assistant. I can help you plan trips, find destinations, suggest activities, and answer any travel-related questions. What would you like to know?",
      isUser: false,
      timestamp: new Date(),
      suggestions: [
        "Plan a trip to Bali",
        "Best places in India",
        "Budget travel tips",
        "Travel safety advice"
      ]
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollViewRef = useRef<ScrollView>(null);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const sampleResponses = [
    {
      text: "The best places to visit in India in October are:\n\n• Jammu & Kashmir - Perfect weather for sightseeing\n• Nainital - Beautiful hill station with lakes\n• Goa - Great beaches and festivals\n• Rajasthan - Pleasant weather for desert exploration\n\nOctober offers cool and pleasant weather across these destinations, making it one of the best months for travel in India.",
      hasImage: true,
      imageUrl: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=400&h=300&fit=crop',
      actionButtons: ['View Itinerary', 'Book Now', 'More Details']
    },
    {
      text: "For budget travel in Southeast Asia, here are my top tips:\n\n• Stay in hostels or guesthouses\n• Eat local street food\n• Use public transportation\n• Travel during off-peak seasons\n• Book flights in advance\n• Consider work-exchange programs",
      actionButtons: ['Budget Calculator', 'Hostel Finder', 'Flight Deals']
    },
    {
      text: "Bali is perfect for a 7-day trip! Here's a suggested itinerary:\n\nDay 1-2: Ubud (rice terraces, temples)\nDay 3-4: Seminyak (beaches, nightlife)\nDay 5-6: Nusa Penida (island hopping)\nDay 7: Uluwatu (cliff views, sunset)\n\nWould you like me to create a detailed itinerary for you?",
      hasImage: true,
      imageUrl: 'https://images.unsplash.com/photo-1537951592466-5fa1a2371f8c?w=400&h=300&fit=crop',
      actionButtons: ['Create Itinerary', 'Book Hotels', 'Find Flights']
    }
  ];

  const handleSendMessage = async () => {
    if (inputText.trim() === '') return;

    const newMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      isUser: true,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, newMessage]);
    const currentInput = inputText;
    setInputText('');
    setIsTyping(true);

    try {
      // Prepare conversation history for AI
      const conversationHistory = messages.map(msg => ({
        role: msg.isUser ? 'user' : 'assistant',
        content: msg.text
      }));

      // Get AI response
      const aiResponse = await aiService.generateResponse(currentInput, conversationHistory);
      
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: aiResponse.text,
        isUser: false,
        timestamp: new Date(),
        hasImage: aiResponse.hasImage,
        imageUrl: aiResponse.imageUrl,
        actionButtons: aiResponse.actionButtons,
        suggestions: aiResponse.suggestions,
      };

      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error('AI Service Error:', error);
      
      // Fallback to mock response if AI fails
      const randomResponse = sampleResponses[Math.floor(Math.random() * sampleResponses.length)];
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: randomResponse.text,
        isUser: false,
        timestamp: new Date(),
        hasImage: randomResponse.hasImage,
        imageUrl: randomResponse.imageUrl,
        actionButtons: randomResponse.actionButtons,
      };

      setMessages(prev => [...prev, aiMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSuggestionPress = (suggestion: string) => {
    setInputText(suggestion);
  };

  const handleActionButton = (action: string) => {
    const actionMessage: Message = {
      id: Date.now().toString(),
      text: `You clicked: ${action}`,
      isUser: true,
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, actionMessage]);
  };

  const renderMessage = (message: Message, index: number) => (
    <Animated.View
      key={message.id}
      style={[
        styles.messageContainer,
        message.isUser ? styles.userMessage : styles.aiMessage,
        {
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }],
        },
      ]}
    >
      {!message.isUser && (
        <View style={styles.aiAvatar}>
          <View style={styles.avatarGradient}>
            <Ionicons name="sparkles" size={20} color="#FFFFFF" />
          </View>
        </View>
      )}
      
      <View
        style={[
          styles.messageBubble,
          message.isUser ? styles.userBubble : styles.aiBubble,
        ]}
      >
        <Text
          style={[
            styles.messageText,
            message.isUser ? styles.userText : styles.aiText,
          ]}
        >
          {message.text}
        </Text>
        
        {message.hasImage && message.imageUrl && (
          <View style={styles.imageContainer}>
            <Image source={{ uri: message.imageUrl }} style={styles.messageImage} />
            <View style={styles.imageOverlay}>
              <Ionicons name="expand" size={20} color="#FFFFFF" />
            </View>
          </View>
        )}
        
        {message.actionButtons && (
          <View style={styles.actionButtonsContainer}>
            {message.actionButtons.map((button, btnIndex) => (
              <TouchableOpacity
                key={btnIndex}
                style={styles.actionButton}
                onPress={() => handleActionButton(button)}
              >
                <Text style={styles.actionButtonText}>{button}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {message.suggestions && (
          <View style={styles.suggestionsContainer}>
            <Text style={styles.suggestionsTitle}>Quick suggestions:</Text>
            <View style={styles.suggestionsGrid}>
              {message.suggestions.map((suggestion, sugIndex) => (
                <TouchableOpacity
                  key={sugIndex}
                  style={styles.suggestionChip}
                  onPress={() => handleSuggestionPress(suggestion)}
                >
                  <Text style={styles.suggestionText}>{suggestion}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}
      </View>
    </Animated.View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1a1a2e" />
      
      {/* Header with Theme Colors */}
      <View style={styles.header}>
        <SafeAreaView style={styles.headerContent}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          
          <View style={styles.headerCenter}>
            <View style={styles.aiStatusIndicator}>
              <View style={styles.statusDot} />
              <Text style={styles.statusText}>AI Assistant</Text>
            </View>
            <Text style={styles.headerTitle}>Travel Companion</Text>
          </View>
          
          <TouchableOpacity 
            style={styles.menuButton}
            onPress={() => navigation.navigate('AIConfig' as never)}
          >
            <Ionicons name="settings" size={24} color="#FFFFFF" />
          </TouchableOpacity>
        </SafeAreaView>
      </View>

      {/* Messages Container */}
      <ScrollView
        ref={scrollViewRef}
        style={styles.messagesContainer}
        contentContainerStyle={styles.messagesContent}
        showsVerticalScrollIndicator={false}
      >
        {messages.map(renderMessage)}
        
        {isTyping && (
          <View style={[styles.messageContainer, styles.aiMessage]}>
            <View style={styles.aiAvatar}>
              <View style={styles.avatarGradient}>
                <Ionicons name="sparkles" size={20} color="#FFFFFF" />
              </View>
            </View>
            <View style={[styles.messageBubble, styles.aiBubble]}>
              <View style={styles.typingIndicator}>
                <Animated.View style={[styles.typingDot, { animationDelay: 0 }]} />
                <Animated.View style={[styles.typingDot, { animationDelay: 200 }]} />
                <Animated.View style={[styles.typingDot, { animationDelay: 400 }]} />
              </View>
            </View>
          </View>
        )}
      </ScrollView>

      {/* Input Area with Theme Colors */}
      <View style={styles.inputArea}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.inputContainer}
        >
          <View style={styles.inputWrapper}>
            <TouchableOpacity style={styles.attachButton}>
              <Ionicons name="attach" size={24} color="#F9B17A" />
            </TouchableOpacity>
            
            <TextInput
              style={styles.textInput}
              placeholder="Ask me anything about travel..."
              placeholderTextColor="#676F9D"
              value={inputText}
              onChangeText={setInputText}
              multiline
              maxLength={500}
            />
            
            <TouchableOpacity
              style={[
                styles.sendButton,
                inputText.trim() ? styles.sendButtonActive : styles.sendButtonInactive
              ]}
              onPress={handleSendMessage}
              disabled={!inputText.trim()}
            >
              <Ionicons 
                name="send" 
                size={20} 
                color={inputText.trim() ? "#2D3250" : "#FFFFFF"} 
              />
            </TouchableOpacity>
          </View>
          
          <View style={styles.inputFooter}>
            <Text style={styles.inputHint}>
              💡 Try asking about destinations, budgets, or travel tips
            </Text>
          </View>
        </KeyboardAvoidingView>
      </View>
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
    paddingTop: 10,
    paddingBottom: 20,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
    marginHorizontal: 20,
  },
  aiStatusIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#4CAF50',
    marginRight: 8,
  },
  statusText: {
    fontSize: 12,
    color: '#F5F5DC',
    fontWeight: '500',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: -0.5,
  },
  menuButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  messagesContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  messagesContent: {
    paddingVertical: 20,
  },
  messageContainer: {
    flexDirection: 'row',
    marginBottom: 20,
    alignItems: 'flex-end',
  },
  userMessage: {
    justifyContent: 'flex-end',
  },
  aiMessage: {
    justifyContent: 'flex-start',
  },
  aiAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginRight: 12,
    marginBottom: 4,
  },
  avatarGradient: {
    width: '100%',
    height: '100%',
    borderRadius: 18,
    backgroundColor: '#F9B17A',
    justifyContent: 'center',
    alignItems: 'center',
  },
  messageBubble: {
    maxWidth: width * 0.75,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 20,
  },
  userBubble: {
    backgroundColor: '#F9B17A',
    borderBottomRightRadius: 4,
  },
  aiBubble: {
    backgroundColor: '#424769',
    borderBottomLeftRadius: 4,
    borderWidth: 1,
    borderColor: '#676F9D',
  },
  messageText: {
    fontSize: 16,
    lineHeight: 22,
  },
  userText: {
    color: '#2D3250',
    fontWeight: '500',
  },
  aiText: {
    color: '#FFFFFF',
  },
  imageContainer: {
    marginTop: 12,
    borderRadius: 12,
    overflow: 'hidden',
    position: 'relative',
  },
  messageImage: {
    width: '100%',
    height: 200,
    borderRadius: 12,
  },
  imageOverlay: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionButtonsContainer: {
    marginTop: 12,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  actionButton: {
    backgroundColor: '#F9B17A',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
    shadowColor: '#F9B17A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 2,
  },
  actionButtonText: {
    color: '#2D3250',
    fontSize: 14,
    fontWeight: '600',
  },
  suggestionsContainer: {
    marginTop: 12,
  },
  suggestionsTitle: {
    fontSize: 14,
    color: '#F9B17A',
    marginBottom: 8,
    fontWeight: '500',
  },
  suggestionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  suggestionChip: {
    backgroundColor: '#2D3250',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#676F9D',
  },
  suggestionText: {
    color: '#F9B17A',
    fontSize: 12,
    fontWeight: '500',
  },
  typingIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  typingDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#F9B17A',
  },
  inputArea: {
    backgroundColor: '#1A1F3A',
    paddingBottom: 20,
    borderTopWidth: 1,
    borderTopColor: '#676F9D',
  },
  inputContainer: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'flex-end',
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
  attachButton: {
    marginRight: 12,
    padding: 4,
  },
  textInput: {
    flex: 1,
    fontSize: 16,
    color: '#FFFFFF',
    maxHeight: 100,
    paddingVertical: 8,
  },
  sendButton: {
    marginLeft: 12,
    width: 40,
    height: 40,
    borderRadius: 20,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendButtonActive: {
    backgroundColor: '#F9B17A',
  },
  sendButtonInactive: {
    backgroundColor: '#676F9D',
  },
  inputFooter: {
    marginTop: 8,
    alignItems: 'center',
  },
  inputHint: {
    fontSize: 12,
    color: '#F9B17A',
    textAlign: 'center',
  },
});

export default ChatbotScreen;