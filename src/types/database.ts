// Tourez Travel App - Database Types
// Generated from Supabase schema

export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          email: string;
          full_name: string | null;
          avatar_url: string | null;
          phone: string | null;
          date_of_birth: string | null;
          nationality: string | null;
          preferences: Record<string, any>;
          created_at: string;
          updated_at: string;
          is_active: boolean;
        };
        Insert: {
          id: string;
          email: string;
          full_name?: string | null;
          avatar_url?: string | null;
          phone?: string | null;
          date_of_birth?: string | null;
          nationality?: string | null;
          preferences?: Record<string, any>;
          created_at?: string;
          updated_at?: string;
          is_active?: boolean;
        };
        Update: {
          id?: string;
          email?: string;
          full_name?: string | null;
          avatar_url?: string | null;
          phone?: string | null;
          date_of_birth?: string | null;
          nationality?: string | null;
          preferences?: Record<string, any>;
          created_at?: string;
          updated_at?: string;
          is_active?: boolean;
        };
      };
      user_preferences: {
        Row: {
          id: string;
          user_id: string;
          theme: 'light' | 'dark';
          language: string;
          currency: string;
          notifications_enabled: boolean;
          email_notifications: boolean;
          push_notifications: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          theme?: 'light' | 'dark';
          language?: string;
          currency?: string;
          notifications_enabled?: boolean;
          email_notifications?: boolean;
          push_notifications?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          theme?: 'light' | 'dark';
          language?: string;
          currency?: string;
          notifications_enabled?: boolean;
          email_notifications?: boolean;
          push_notifications?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      countries: {
        Row: {
          id: string;
          name: string;
          code: string;
          continent: string | null;
          currency: string | null;
          language: string | null;
          flag_url: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          code: string;
          continent?: string | null;
          currency?: string | null;
          language?: string | null;
          flag_url?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          code?: string;
          continent?: string | null;
          currency?: string | null;
          language?: string | null;
          flag_url?: string | null;
          created_at?: string;
        };
      };
      cities: {
        Row: {
          id: string;
          name: string;
          country_id: string;
          latitude: number | null;
          longitude: number | null;
          timezone: string | null;
          population: number | null;
          description: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          country_id: string;
          latitude?: number | null;
          longitude?: number | null;
          timezone?: string | null;
          population?: number | null;
          description?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          country_id?: string;
          latitude?: number | null;
          longitude?: number | null;
          timezone?: string | null;
          population?: number | null;
          description?: string | null;
          created_at?: string;
        };
      };
      attractions: {
        Row: {
          id: string;
          name: string;
          city_id: string;
          category: string;
          description: string | null;
          address: string | null;
          latitude: number | null;
          longitude: number | null;
          rating: number;
          review_count: number;
          price_range: string | null;
          opening_hours: Record<string, any> | null;
          contact_info: Record<string, any> | null;
          images: string[];
          tags: string[];
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          city_id: string;
          category: string;
          description?: string | null;
          address?: string | null;
          latitude?: number | null;
          longitude?: number | null;
          rating?: number;
          review_count?: number;
          price_range?: string | null;
          opening_hours?: Record<string, any> | null;
          contact_info?: Record<string, any> | null;
          images?: string[];
          tags?: string[];
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          city_id?: string;
          category?: string;
          description?: string | null;
          address?: string | null;
          latitude?: number | null;
          longitude?: number | null;
          rating?: number;
          review_count?: number;
          price_range?: string | null;
          opening_hours?: Record<string, any> | null;
          contact_info?: Record<string, any> | null;
          images?: string[];
          tags?: string[];
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      trips: {
        Row: {
          id: string;
          user_id: string;
          title: string;
          description: string | null;
          start_date: string;
          end_date: string;
          budget: number | null;
          currency: string;
          travelers_count: number;
          status: 'planned' | 'booked' | 'in_progress' | 'completed' | 'cancelled';
          is_public: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          title: string;
          description?: string | null;
          start_date: string;
          end_date: string;
          budget?: number | null;
          currency?: string;
          travelers_count?: number;
          status?: 'planned' | 'booked' | 'in_progress' | 'completed' | 'cancelled';
          is_public?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          title?: string;
          description?: string | null;
          start_date?: string;
          end_date?: string;
          budget?: number | null;
          currency?: string;
          travelers_count?: number;
          status?: 'planned' | 'booked' | 'in_progress' | 'completed' | 'cancelled';
          is_public?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      trip_destinations: {
        Row: {
          id: string;
          trip_id: string;
          city_id: string;
          arrival_date: string | null;
          departure_date: string | null;
          order_index: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          trip_id: string;
          city_id: string;
          arrival_date?: string | null;
          departure_date?: string | null;
          order_index?: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          trip_id?: string;
          city_id?: string;
          arrival_date?: string | null;
          departure_date?: string | null;
          order_index?: number;
          created_at?: string;
        };
      };
      trip_activities: {
        Row: {
          id: string;
          trip_id: string;
          attraction_id: string;
          activity_date: string;
          start_time: string | null;
          end_time: string | null;
          notes: string | null;
          cost: number | null;
          currency: string;
          status: 'planned' | 'booked' | 'completed' | 'cancelled';
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          trip_id: string;
          attraction_id: string;
          activity_date: string;
          start_time?: string | null;
          end_time?: string | null;
          notes?: string | null;
          cost?: number | null;
          currency?: string;
          status?: 'planned' | 'booked' | 'completed' | 'cancelled';
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          trip_id?: string;
          attraction_id?: string;
          activity_date?: string;
          start_time?: string | null;
          end_time?: string | null;
          notes?: string | null;
          cost?: number | null;
          currency?: string;
          status?: 'planned' | 'booked' | 'completed' | 'cancelled';
          created_at?: string;
          updated_at?: string;
        };
      };
      bookings: {
        Row: {
          id: string;
          user_id: string;
          trip_id: string;
          booking_type: string;
          provider_name: string | null;
          provider_booking_id: string | null;
          item_name: string;
          item_description: string | null;
          booking_date: string;
          check_in_date: string | null;
          check_out_date: string | null;
          amount: number;
          currency: string;
          status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
          payment_status: 'pending' | 'paid' | 'refunded' | 'failed';
          booking_details: Record<string, any> | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          trip_id: string;
          booking_type: string;
          provider_name?: string | null;
          provider_booking_id?: string | null;
          item_name: string;
          item_description?: string | null;
          booking_date: string;
          check_in_date?: string | null;
          check_out_date?: string | null;
          amount: number;
          currency?: string;
          status?: 'pending' | 'confirmed' | 'cancelled' | 'completed';
          payment_status?: 'pending' | 'paid' | 'refunded' | 'failed';
          booking_details?: Record<string, any> | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          trip_id?: string;
          booking_type?: string;
          provider_name?: string | null;
          provider_booking_id?: string | null;
          item_name?: string;
          item_description?: string | null;
          booking_date?: string;
          check_in_date?: string | null;
          check_out_date?: string | null;
          amount?: number;
          currency?: string;
          status?: 'pending' | 'confirmed' | 'cancelled' | 'completed';
          payment_status?: 'pending' | 'paid' | 'refunded' | 'failed';
          booking_details?: Record<string, any> | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      reviews: {
        Row: {
          id: string;
          user_id: string;
          attraction_id: string;
          trip_id: string | null;
          rating: number;
          title: string | null;
          comment: string | null;
          images: string[];
          is_verified: boolean;
          helpful_count: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          attraction_id: string;
          trip_id?: string | null;
          rating: number;
          title?: string | null;
          comment?: string | null;
          images?: string[];
          is_verified?: boolean;
          helpful_count?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          attraction_id?: string;
          trip_id?: string | null;
          rating?: number;
          title?: string | null;
          comment?: string | null;
          images?: string[];
          is_verified?: boolean;
          helpful_count?: number;
          created_at?: string;
          updated_at?: string;
        };
      };
      trip_combos: {
        Row: {
          id: string;
          title: string;
          description: string | null;
          original_price: number;
          discounted_price: number;
          currency: string;
          discount_percentage: number | null;
          valid_from: string;
          valid_until: string;
          max_travelers: number | null;
          destinations: Record<string, any>;
          inclusions: string[];
          exclusions: string[];
          terms_conditions: string | null;
          images: string[];
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          description?: string | null;
          original_price: number;
          discounted_price: number;
          currency?: string;
          discount_percentage?: number | null;
          valid_from: string;
          valid_until: string;
          max_travelers?: number | null;
          destinations: Record<string, any>;
          inclusions?: string[];
          exclusions?: string[];
          terms_conditions?: string | null;
          images?: string[];
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          description?: string | null;
          original_price?: number;
          discounted_price?: number;
          currency?: string;
          discount_percentage?: number | null;
          valid_from?: string;
          valid_until?: string;
          max_travelers?: number | null;
          destinations?: Record<string, any>;
          inclusions?: string[];
          exclusions?: string[];
          terms_conditions?: string | null;
          images?: string[];
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      festive_events: {
        Row: {
          id: string;
          title: string;
          subtitle: string | null;
          description: string | null;
          city_id: string;
          start_date: string;
          end_date: string;
          event_type: string | null;
          images: string[];
          highlights: string[];
          participation_info: string | null;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          subtitle?: string | null;
          description?: string | null;
          city_id: string;
          start_date: string;
          end_date: string;
          event_type?: string | null;
          images?: string[];
          highlights?: string[];
          participation_info?: string | null;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          subtitle?: string | null;
          description?: string | null;
          city_id?: string;
          start_date?: string;
          end_date?: string;
          event_type?: string | null;
          images?: string[];
          highlights?: string[];
          participation_info?: string | null;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      travel_themes: {
        Row: {
          id: string;
          name: string;
          description: string | null;
          icon_url: string | null;
          color_code: string | null;
          is_active: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          description?: string | null;
          icon_url?: string | null;
          color_code?: string | null;
          is_active?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          description?: string | null;
          icon_url?: string | null;
          color_code?: string | null;
          is_active?: boolean;
          created_at?: string;
        };
      };
      user_follows: {
        Row: {
          id: string;
          follower_id: string;
          following_id: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          follower_id: string;
          following_id: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          follower_id?: string;
          following_id?: string;
          created_at?: string;
        };
      };
      trip_shares: {
        Row: {
          id: string;
          trip_id: string;
          user_id: string;
          share_type: 'public' | 'followers' | 'private';
          created_at: string;
        };
        Insert: {
          id?: string;
          trip_id: string;
          user_id: string;
          share_type?: 'public' | 'followers' | 'private';
          created_at?: string;
        };
        Update: {
          id?: string;
          trip_id?: string;
          user_id?: string;
          share_type?: 'public' | 'followers' | 'private';
          created_at?: string;
        };
      };
      user_wallets: {
        Row: {
          id: string;
          user_id: string;
          wallet_address: string;
          wallet_type: string;
          is_verified: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          wallet_address: string;
          wallet_type: string;
          is_verified?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          wallet_address?: string;
          wallet_type?: string;
          is_verified?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      nft_collections: {
        Row: {
          id: string;
          name: string;
          description: string | null;
          contract_address: string | null;
          blockchain: string | null;
          total_supply: number | null;
          is_active: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          description?: string | null;
          contract_address?: string | null;
          blockchain?: string | null;
          total_supply?: number | null;
          is_active?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          description?: string | null;
          contract_address?: string | null;
          blockchain?: string | null;
          total_supply?: number | null;
          is_active?: boolean;
          created_at?: string;
        };
      };
    };
    Views: {
      // Add views here if needed
    };
    Functions: {
      // Add functions here if needed
    };
    Enums: {
      // Add enums here if needed
    };
  };
}

// Helper types for common operations
export type Tables<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Row'];
export type TablesInsert<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Insert'];
export type TablesUpdate<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Update'];

// Specific table types
export type User = Tables<'users'>;
export type UserInsert = TablesInsert<'users'>;
export type UserUpdate = TablesUpdate<'users'>;

export type Trip = Tables<'trips'>;
export type TripInsert = TablesInsert<'trips'>;
export type TripUpdate = TablesUpdate<'trips'>;

export type Attraction = Tables<'attractions'>;
export type AttractionInsert = TablesInsert<'attractions'>;
export type AttractionUpdate = TablesUpdate<'attractions'>;

export type City = Tables<'cities'>;
export type Country = Tables<'countries'>;

export type Booking = Tables<'bookings'>;
export type Review = Tables<'reviews'>;

export type TripCombo = Tables<'trip_combos'>;
export type FestiveEvent = Tables<'festive_events'>;
export type TravelTheme = Tables<'travel_themes'>;

// Extended types with relationships
export type TripWithDestinations = Trip & {
  trip_destinations: (TripDestination & {
    cities: City & {
      countries: Country;
    };
  })[];
};

export type TripDestination = Tables<'trip_destinations'>;
export type TripActivity = Tables<'trip_activities'>;

export type AttractionWithCity = Attraction & {
  cities: City & {
    countries: Country;
  };
};

export type UserWithPreferences = User & {
  user_preferences: Tables<'user_preferences'>;
};
