# AI Integration Guide

This guide explains how to integrate AI functionality into the Tourez app's chatbot.

## Features Added

### 1. AI Service (`src/services/AIService.ts`)
- **OpenAI GPT Integration**: Uses GPT-3.5-turbo for intelligent responses
- **Conversation Context**: Maintains conversation history for better responses
- **Fallback System**: Graceful degradation to mock responses if AI fails
- **Smart Features**: Automatically adds suggestions, action buttons, and images based on query type

### 2. AI Configuration Screen (`src/screens/AIConfigScreen.tsx`)
- **API Key Management**: Secure storage of OpenAI API key
- **Connection Testing**: Test API key before saving
- **Step-by-step Setup**: Clear instructions for getting API key
- **Status Indicators**: Shows current AI configuration status

### 3. Enhanced Chatbot (`src/screens/ChatbotScreen.tsx`)
- **Real AI Responses**: Uses actual AI instead of mock responses
- **Settings Button**: Easy access to AI configuration
- **Error Handling**: Graceful fallback if AI service fails
- **Context Awareness**: Maintains conversation history

## Setup Instructions

### 1. Get OpenAI API Key
1. Visit [OpenAI Platform](https://platform.openai.com/api-keys)
2. Sign up or log in to your account
3. Create a new API key
4. Copy the API key (starts with `sk-`)

### 2. Configure in App
1. Open the chatbot screen
2. Tap the settings icon in the header
3. Enter your API key
4. Test the connection
5. Save and enable AI features

### 3. Environment Variables (Optional)
For production, you can set the API key as an environment variable:
```bash
export OPENAI_API_KEY=your_api_key_here
```

## AI Features

### Smart Response Generation
- **Travel-focused**: Specialized for travel-related queries
- **Context-aware**: Remembers conversation history
- **Personalized**: Adapts responses based on user queries

### Automatic Feature Detection
- **Suggestions**: Added for planning queries
- **Action Buttons**: Added for booking-related queries  
- **Images**: Added for destination queries
- **Smart Parsing**: Detects query intent automatically

### Fallback System
- **Mock Responses**: If AI service fails
- **Error Handling**: Graceful degradation
- **User Experience**: Seamless operation regardless of AI status

## API Costs

### OpenAI GPT-3.5-turbo Pricing
- **Input**: $0.0015 per 1K tokens
- **Output**: $0.002 per 1K tokens
- **Typical Cost**: ~$0.01-0.05 per conversation

### Cost Optimization
- **Token Limits**: Max 500 tokens per response
- **Efficient Prompts**: Optimized system prompts
- **Smart Caching**: Reduces redundant API calls

## Security

### API Key Storage
- **Local Storage**: Keys stored locally on device
- **No Server**: No data sent to external servers
- **User Control**: Users manage their own API keys

### Privacy
- **No Data Collection**: Conversations not stored
- **Direct API**: Direct connection to OpenAI
- **User Ownership**: Users control their data

## Troubleshooting

### Common Issues
1. **API Key Invalid**: Check key format and validity
2. **Network Error**: Check internet connection
3. **Rate Limits**: OpenAI has usage limits
4. **Billing Issues**: Ensure OpenAI account has credits

### Debug Mode
Enable debug logging by setting:
```javascript
console.log('AI Service Debug:', true);
```

## Future Enhancements

### Planned Features
- **Multiple AI Providers**: Support for Google Gemini, Claude
- **Voice Integration**: Speech-to-text and text-to-speech
- **Image Analysis**: Analyze travel photos
- **Offline Mode**: Local AI models for offline use

### Customization
- **Response Styles**: Different AI personalities
- **Language Support**: Multi-language responses
- **Specialized Models**: Fine-tuned travel models

## Support

For issues or questions:
1. Check the configuration screen for status
2. Test API key connection
3. Review error logs in console
4. Ensure sufficient OpenAI credits

## License

This AI integration uses OpenAI's API and is subject to their terms of service.
