// Tourez Travel App - Supabase Client Configuration
import { createClient } from '@supabase/supabase-js';
import { Database } from '../types/database';

// Supabase configuration
const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

// Check if Supabase is properly configured
const isSupabaseConfigured = supabaseUrl && 
  supabaseAnonKey && 
  supabaseUrl !== 'your-supabase-url' && 
  supabaseAnonKey !== 'your-supabase-anon-key' &&
  supabaseUrl.startsWith('https://');

// Create Supabase client only if properly configured
export const supabase = isSupabaseConfigured 
  ? createClient<Database>(supabaseUrl!, supabaseAnonKey!, {
      auth: {
        // Enable automatic session refresh
        autoRefreshToken: true,
        // Persist session in AsyncStorage
        persistSession: true,
        // Detect session in URL
        detectSessionInUrl: false,
      },
      realtime: {
        // Enable realtime subscriptions
        params: {
          eventsPerSecond: 10,
        },
      },
    })
  : null; // Return null if not configured

// Export configuration status
export const isSupabaseConnected = isSupabaseConfigured;

// Helper functions for common operations
export class SupabaseService {
  // Check if Supabase is available
  private static checkSupabase() {
    if (!supabase) {
      throw new Error('Supabase is not configured. Please set up your environment variables.');
    }
  }

  // User operations
  static async getCurrentUser() {
    this.checkSupabase();
    const { data: { user }, error } = await supabase!.auth.getUser();
    if (error) throw error;
    return user;
  }

  static async getUserProfile(userId: string) {
    const { data, error } = await supabase
      .from('users')
      .select(`
        *,
        user_preferences (*)
      `)
      .eq('id', userId)
      .single();
    
    if (error) throw error;
    return data;
  }

  static async updateUserProfile(userId: string, updates: Partial<Database['public']['Tables']['users']['Update']>) {
    const { data, error } = await supabase
      .from('users')
      .update(updates)
      .eq('id', userId)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }

  // Trip operations
  static async getUserTrips(userId: string) {
    const { data, error } = await supabase
      .from('trips')
      .select(`
        *,
        trip_destinations (
          *,
          cities (
            *,
            countries (*)
          )
        ),
        trip_activities (
          *,
          attractions (*)
        )
      `)
      .eq('user_id', userId)
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data;
  }

  static async createTrip(trip: Database['public']['Tables']['trips']['Insert']) {
    const { data, error } = await supabase
      .from('trips')
      .insert(trip)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }

  static async updateTrip(tripId: string, updates: Database['public']['Tables']['trips']['Update']) {
    const { data, error } = await supabase
      .from('trips')
      .update(updates)
      .eq('id', tripId)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }

  static async deleteTrip(tripId: string) {
    const { error } = await supabase
      .from('trips')
      .delete()
      .eq('id', tripId);
    
    if (error) throw error;
  }

  // Attraction operations
  static async searchAttractions(query: string, filters?: {
    category?: string;
    minRating?: number;
    cityId?: string;
    limit?: number;
  }) {
    let queryBuilder = supabase
      .from('attractions')
      .select(`
        *,
        cities (
          *,
          countries (*)
        )
      `)
      .eq('is_active', true);

    if (query) {
      queryBuilder = queryBuilder.textSearch('name', query);
    }

    if (filters?.category) {
      queryBuilder = queryBuilder.eq('category', filters.category);
    }

    if (filters?.minRating) {
      queryBuilder = queryBuilder.gte('rating', filters.minRating);
    }

    if (filters?.cityId) {
      queryBuilder = queryBuilder.eq('city_id', filters.cityId);
    }

    queryBuilder = queryBuilder.order('rating', { ascending: false });

    if (filters?.limit) {
      queryBuilder = queryBuilder.limit(filters.limit);
    }

    const { data, error } = await queryBuilder;
    if (error) throw error;
    return data;
  }

  static async getAttractionById(attractionId: string) {
    const { data, error } = await supabase
      .from('attractions')
      .select(`
        *,
        cities (
          *,
          countries (*)
        ),
        reviews (
          *,
          users (full_name, avatar_url)
        )
      `)
      .eq('id', attractionId)
      .single();
    
    if (error) throw error;
    return data;
  }

  // Trip combo operations
  static async getTripCombos(filters?: {
    active?: boolean;
    limit?: number;
  }) {
    let queryBuilder = supabase
      .from('trip_combos')
      .select('*')
      .order('discount_percentage', { ascending: false });

    if (filters?.active !== false) {
      queryBuilder = queryBuilder.eq('is_active', true);
    }

    if (filters?.limit) {
      queryBuilder = queryBuilder.limit(filters.limit);
    }

    const { data, error } = await queryBuilder;
    if (error) throw error;
    return data;
  }

  // Festive events operations
  static async getFestiveEvents(filters?: {
    active?: boolean;
    cityId?: string;
    limit?: number;
  }) {
    let queryBuilder = supabase
      .from('festive_events')
      .select(`
        *,
        cities (
          *,
          countries (*)
        )
      `)
      .order('start_date', { ascending: true });

    if (filters?.active !== false) {
      queryBuilder = queryBuilder.eq('is_active', true);
    }

    if (filters?.cityId) {
      queryBuilder = queryBuilder.eq('city_id', filters.cityId);
    }

    if (filters?.limit) {
      queryBuilder = queryBuilder.limit(filters.limit);
    }

    const { data, error } = await queryBuilder;
    if (error) throw error;
    return data;
  }

  // Travel themes operations
  static async getTravelThemes() {
    const { data, error } = await supabase
      .from('travel_themes')
      .select('*')
      .eq('is_active', true)
      .order('name', { ascending: true });
    
    if (error) throw error;
    return data;
  }

  // Review operations
  static async createReview(review: Database['public']['Tables']['reviews']['Insert']) {
    const { data, error } = await supabase
      .from('reviews')
      .insert(review)
      .select(`
        *,
        users (full_name, avatar_url),
        attractions (name)
      `)
      .single();
    
    if (error) throw error;
    return data;
  }

  static async getAttractionReviews(attractionId: string, limit = 10) {
    const { data, error } = await supabase
      .from('reviews')
      .select(`
        *,
        users (full_name, avatar_url)
      `)
      .eq('attraction_id', attractionId)
      .order('created_at', { ascending: false })
      .limit(limit);
    
    if (error) throw error;
    return data;
  }

  // Booking operations
  static async createBooking(booking: Database['public']['Tables']['bookings']['Insert']) {
    const { data, error } = await supabase
      .from('bookings')
      .insert(booking)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }

  static async getUserBookings(userId: string) {
    const { data, error } = await supabase
      .from('bookings')
      .select(`
        *,
        trips (title, start_date, end_date)
      `)
      .eq('user_id', userId)
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data;
  }

  // City and country operations
  static async getCitiesByCountry(countryId: string) {
    const { data, error } = await supabase
      .from('cities')
      .select('*')
      .eq('country_id', countryId)
      .order('name', { ascending: true });
    
    if (error) throw error;
    return data;
  }

  static async getAllCountries() {
    const { data, error } = await supabase
      .from('countries')
      .select('*')
      .order('name', { ascending: true });
    
    if (error) throw error;
    return data;
  }

  // Search operations
  static async searchCities(query: string, limit = 10) {
    const { data, error } = await supabase
      .from('cities')
      .select(`
        *,
        countries (*)
      `)
      .textSearch('name', query)
      .limit(limit);
    
    if (error) throw error;
    return data;
  }

  // Community operations
  static async followUser(followerId: string, followingId: string) {
    const { data, error } = await supabase
      .from('user_follows')
      .insert({
        follower_id: followerId,
        following_id: followingId,
      })
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }

  static async unfollowUser(followerId: string, followingId: string) {
    const { error } = await supabase
      .from('user_follows')
      .delete()
      .eq('follower_id', followerId)
      .eq('following_id', followingId);
    
    if (error) throw error;
  }

  static async getUserFollowers(userId: string) {
    const { data, error } = await supabase
      .from('user_follows')
      .select(`
        *,
        users:follower_id (id, full_name, avatar_url)
      `)
      .eq('following_id', userId);
    
    if (error) throw error;
    return data;
  }

  static async getUserFollowing(userId: string) {
    const { data, error } = await supabase
      .from('user_follows')
      .select(`
        *,
        users:following_id (id, full_name, avatar_url)
      `)
      .eq('follower_id', userId);
    
    if (error) throw error;
    return data;
  }
}

// Export types for use in components
export type { Database } from '../types/database';
export type { User, Trip, Attraction, City, Country, Booking, Review, TripCombo, FestiveEvent, TravelTheme } from '../types/database';
