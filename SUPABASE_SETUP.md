# Tourez App - Supabase Database Setup

## Current Status
❌ **NOT CONNECTED** - The app is currently using mock data and is not connected to Supabase database.

## Quick Setup Guide

### 1. Create Supabase Project
1. Go to [supabase.com](https://supabase.com)
2. Sign up/Login with your account
3. Click "New Project"
4. Choose your organization
5. Enter project details:
   - **Name**: `tourez-travel-app`
   - **Database Password**: Create a strong password
   - **Region**: Choose closest to your users
6. Click "Create new project"
7. Wait for the project to be ready (2-3 minutes)

### 2. Get Your Credentials
1. Go to your project dashboard
2. Click on "Settings" (gear icon) in the sidebar
3. Click on "API" in the settings menu
4. Copy the following values:
   - **Project URL** (e.g., `https://abcdefghijklmnop.supabase.co`)
   - **Anon/Public Key** (starts with `eyJ...`)

### 3. Update Environment File
1. Open `.env` file in the project root
2. Replace the placeholder values:
```bash
EXPO_PUBLIC_SUPABASE_URL=https://your-actual-project-ref.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-actual-anon-key-here
```

### 4. Set Up Database Schema
1. Go to your Supabase dashboard
2. Click on "SQL Editor" in the sidebar
3. Click "New query"
4. Copy the entire contents of `database/schema.sql`
5. Paste it into the SQL editor
6. Click "Run" to execute the schema

### 5. Verify Connection
1. Restart your Expo development server:
   ```bash
   npx expo start --clear
   ```
2. Open the app and check the home screen
3. You should see a database status indicator showing "Connected"

## Database Features Available

Once connected, the app will have access to:

### ✅ User Management
- User authentication and profiles
- User preferences and settings
- Secure data isolation

### ✅ Location Data
- Countries, cities, and attractions
- Search and filtering capabilities
- Location-based recommendations

### ✅ Trip Management
- Create and manage trips
- Add destinations and activities
- Track trip progress

### ✅ Community Features
- User follows and social interactions
- Trip sharing and reviews
- Real-time updates

### ✅ Booking System
- Hotel and flight bookings
- Payment tracking
- Booking history

### ✅ Content Management
- Trip combos and deals
- Festive events
- Travel themes

## Troubleshooting

### Connection Issues
- **"Invalid API key"**: Check your anon key in `.env`
- **"Invalid URL"**: Verify your project URL in `.env`
- **"Network error"**: Check your internet connection

### Database Errors
- **"Table doesn't exist"**: Run the schema.sql file
- **"Permission denied"**: Check RLS policies
- **"Connection timeout"**: Check Supabase status

### Development Issues
- **Environment not loading**: Restart Expo server
- **Type errors**: Check database types are generated
- **Build errors**: Clear Metro cache

## Next Steps After Setup

1. **Test the connection** - Verify database status shows "Connected"
2. **Create sample data** - Add some test countries and cities
3. **Test user features** - Try creating a user account
4. **Test trip creation** - Create a sample trip
5. **Test real-time features** - Check if updates sync in real-time

## Production Considerations

- **Environment variables**: Use different keys for production
- **Database security**: Review RLS policies
- **Performance**: Monitor query performance
- **Backups**: Enable automatic backups
- **Monitoring**: Set up error tracking

## Support

If you encounter issues:
1. Check the Supabase dashboard for errors
2. Review the console logs in your app
3. Check the database logs in Supabase
4. Refer to the Supabase documentation

---

**Note**: The app is designed to work with mock data if Supabase is not connected, but you'll get the full experience with a proper database connection.

