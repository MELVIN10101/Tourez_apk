// AI Service for Chatbot Integration
// Handles communication with OpenAI GPT API

interface AIResponse {
  text: string;
  hasImage?: boolean;
  imageUrl?: string;
  actionButtons?: string[];
  suggestions?: string[];
}

class AIService {
  private apiKey: string | null = null;
  private baseUrl = 'https://api.openai.com/v1/chat/completions';

  constructor() {
    // In production, store API key securely (e.g., environment variables)
    this.apiKey = process.env.OPENAI_API_KEY || null;
  }

  setApiKey(apiKey: string) {
    this.apiKey = apiKey;
  }

  private async makeRequest(messages: Array<{role: string, content: string}>): Promise<string> {
    if (!this.apiKey) {
      throw new Error('OpenAI API key not configured');
    }

    const response = await fetch(this.baseUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: `You are a helpful AI travel assistant for the Tourez app. You help users with:
            - Trip planning and recommendations
            - Destination information and travel tips
            - Budget travel advice
            - Safety and cultural information
            - Itinerary suggestions
            - Travel logistics and booking advice
            
            Keep responses concise, helpful, and travel-focused. Use emojis sparingly but appropriately.
            If asked about non-travel topics, politely redirect to travel-related assistance.`
          },
          ...messages
        ],
        max_tokens: 500,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(`OpenAI API error: ${errorData.error?.message || 'Unknown error'}`);
    }

    const data = await response.json();
    return data.choices[0]?.message?.content || 'Sorry, I could not generate a response.';
  }

  async generateResponse(userMessage: string, conversationHistory: Array<{role: string, content: string}> = []): Promise<AIResponse> {
    try {
      // Add user message to conversation history
      const messages = [
        ...conversationHistory,
        { role: 'user', content: userMessage }
      ];

      const aiResponse = await this.makeRequest(messages);

      // Parse response and determine if it should include additional features
      const response: AIResponse = {
        text: aiResponse,
      };

      // Add suggestions for common travel queries
      if (this.shouldAddSuggestions(userMessage)) {
        response.suggestions = [
          "Plan a trip to this destination",
          "Find budget accommodations",
          "Best time to visit",
          "Local attractions to see"
        ];
      }

      // Add action buttons for specific types of queries
      if (this.shouldAddActionButtons(userMessage)) {
        response.actionButtons = [
          "Create Itinerary",
          "Find Hotels",
          "Book Flights",
          "More Details"
        ];
      }

      // Add image for destination-related queries
      if (this.shouldAddImage(userMessage)) {
        response.hasImage = true;
        response.imageUrl = this.getDestinationImage(userMessage);
      }

      return response;
    } catch (error) {
      console.error('AI Service Error:', error);
      
      // Fallback to mock responses if AI service fails
      return this.getFallbackResponse(userMessage);
    }
  }

  private shouldAddSuggestions(message: string): boolean {
    const suggestionKeywords = ['plan', 'trip', 'visit', 'destination', 'travel', 'vacation'];
    return suggestionKeywords.some(keyword => 
      message.toLowerCase().includes(keyword)
    );
  }

  private shouldAddActionButtons(message: string): boolean {
    const actionKeywords = ['book', 'reserve', 'itinerary', 'hotel', 'flight', 'accommodation'];
    return actionKeywords.some(keyword => 
      message.toLowerCase().includes(keyword)
    );
  }

  private shouldAddImage(message: string): boolean {
    const destinationKeywords = ['bali', 'paris', 'tokyo', 'london', 'new york', 'rome', 'barcelona', 'dubai'];
    return destinationKeywords.some(keyword => 
      message.toLowerCase().includes(keyword)
    );
  }

  private getDestinationImage(message: string): string {
    const destinationImages: { [key: string]: string } = {
      'bali': 'https://images.unsplash.com/photo-1537951592466-5fa1a2371f8c?w=400&h=300&fit=crop',
      'paris': 'https://images.unsplash.com/photo-1502602898536-47ad22581b52?w=400&h=300&fit=crop',
      'tokyo': 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400&h=300&fit=crop',
      'london': 'https://images.unsplash.com/photo-1513635269975-59663e0ae1c8?w=400&h=300&fit=crop',
      'new york': 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=400&h=300&fit=crop',
      'rome': 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=400&h=300&fit=crop',
      'barcelona': 'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=400&h=300&fit=crop',
      'dubai': 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=400&h=300&fit=crop',
    };

    const lowerMessage = message.toLowerCase();
    for (const [destination, imageUrl] of Object.entries(destinationImages)) {
      if (lowerMessage.includes(destination)) {
        return imageUrl;
      }
    }

    // Default travel image
    return 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400&h=300&fit=crop';
  }

  private getFallbackResponse(userMessage: string): AIResponse {
    const fallbackResponses = [
      {
        text: "I'm here to help with your travel planning! I can assist with destination recommendations, itinerary planning, budget advice, and travel tips. What would you like to know?",
        suggestions: [
          "Plan a trip to Bali",
          "Best places in India", 
          "Budget travel tips",
          "Travel safety advice"
        ]
      },
      {
        text: "I'd be happy to help you plan your next adventure! I can provide information about destinations, suggest activities, help with budgeting, and answer any travel-related questions you might have.",
        suggestions: [
          "Where to go in Europe",
          "Southeast Asia itinerary",
          "Solo travel tips",
          "Family vacation ideas"
        ]
      },
      {
        text: "Let's make your travel dreams come true! I can help you discover amazing destinations, plan detailed itineraries, find the best deals, and ensure you have a safe and memorable trip.",
        suggestions: [
          "Adventure travel destinations",
          "Cultural experiences",
          "Beach destinations",
          "City breaks"
        ]
      }
    ];

    return fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];
  }

  // Method to check if AI service is properly configured
  isConfigured(): boolean {
    return this.apiKey !== null;
  }

  // Method to get configuration instructions
  getConfigurationInstructions(): string {
    return `To enable AI features, you need to:
1. Get an OpenAI API key from https://platform.openai.com/api-keys
2. Add it to your environment variables as OPENAI_API_KEY
3. Or call aiService.setApiKey('your-api-key') in your app

Without an API key, the chatbot will use fallback responses.`;
  }
}

// Export singleton instance
export const aiService = new AIService();
export default aiService;
