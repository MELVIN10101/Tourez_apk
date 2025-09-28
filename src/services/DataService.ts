// Tourez App - Data Service
// Handles data operations with fallback to mock data when Supabase is not connected

import { supabase, isSupabaseConnected } from '../lib/supabase';

export interface Trip {
  id: string;
  destination: string;
  type: 'Domestic Trip' | 'International Trip';
  plan: string;
  companion: string;
  image: string;
  color: string;
  photos?: string[]; // Array of photo URLs
  created_at?: string;
  updated_at?: string;
}

export interface Location {
  id: string;
  name: string;
  rating: number;
  reviewCount: number;
  distance: string;
  image: string;
  cuisine?: string;
  latitude: number;
  longitude: number;
}

// Helper function to get default image based on trip title
function getDefaultImageForTrip(title: string): string {
  if (title.toLowerCase().includes('european') || title.toLowerCase().includes('europe')) {
    return 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=400&h=300&fit=crop';
  } else if (title.toLowerCase().includes('asian') || title.toLowerCase().includes('asia')) {
    return 'https://images.unsplash.com/photo-1506905925346-14b1e0c0e906?w=400&h=300&fit=crop';
  } else if (title.toLowerCase().includes('americas') || title.toLowerCase().includes('america')) {
    return 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=400&h=300&fit=crop';
  } else {
    return 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400&h=300&fit=crop';
  }
}

class DataService {
  private isConnected = false;

  constructor() {
    this.checkConnection();
  }

  private async checkConnection() {
    // First check if Supabase is configured
    if (!isSupabaseConnected || !supabase) {
      this.isConnected = false;
      return;
    }

    try {
      const { error } = await supabase
        .from('countries')
        .select('count')
        .limit(1);
      
      this.isConnected = !error;
    } catch {
      this.isConnected = false;
    }
  }

  // Mock data fallbacks
  private mockTrips: Trip[] = [
    {
      id: '1',
      destination: 'Puducherry',
      type: 'Domestic Trip',
      plan: 'Plan : From MakeMyTrip',
      companion: 'With Friends',
      image: 'https://images.unsplash.com/photo-1549144520-3fe3f1752002?w=300&h=200&fit=crop',
      color: '#FF6B6B',
    },
    {
      id: '2',
      destination: 'Bali',
      type: 'International Trip',
      plan: 'Plan : From MakeMyTrip',
      companion: 'With Family',
      image: 'https://images.unsplash.com/photo-1533105079780-fdcd0d70d280?w=300&h=200&fit=crop',
      color: '#4ECDC4',
    },
    {
      id: '3',
      destination: 'Hyderabad',
      type: 'Domestic Trip',
      plan: 'Plan : From ThomasCook',
      companion: 'With Friends',
      image: 'https://images.unsplash.com/photo-1566073771259-6a85073771259-6a8506099945?w=300&h=200&fit=crop',
      color: '#45B7D1',
    },
    {
      id: '4',
      destination: 'Vietnam',
      type: 'International Trip',
      plan: 'Plan : From ThomasCook',
      companion: 'With Family',
      image: 'https://images.unsplash.com/photo-1506905925346-14b1e0c0e906?w=300&h=200&fit=crop',
      color: '#96CEB4',
    },
    {
      id: '5',
      destination: 'Alleppey',
      type: 'Domestic Trip',
      plan: 'Plan : From MakeMyTrip',
      companion: 'With Friends',
      image: 'https://images.unsplash.com/photo-1506905925346-14b1e0c0e906?w=300&h=200&fit=crop',
      color: '#FECA57',
    },
  ];

  private mockLocations: Location[] = [
    {
      id: '1',
      name: 'The Promenade',
      rating: 4.5,
      reviewCount: 1200,
      distance: '2.5km',
      image: 'https://images.unsplash.com/photo-1582719508461-905c67377102?w=300&h=200&fit=crop',
      cuisine: 'Multi-cuisine',
      latitude: 11.9290,
      longitude: 79.8280,
    },
    {
      id: '2',
      name: 'Le Cafe',
      rating: 4.2,
      reviewCount: 850,
      distance: '1.8km',
      image: 'https://images.unsplash.com/photo-1504754524776-8f4f69908586?w=300&h=200&fit=crop',
      cuisine: 'Cafe',
      latitude: 11.9305,
      longitude: 79.8310,
    },
    {
      id: '3',
      name: 'Auroville',
      rating: 4.7,
      reviewCount: 2500,
      distance: '10km',
      image: 'https://images.unsplash.com/photo-1587381420270-3b3b3b3b3b3b?w=300&h=200&fit=crop',
      latitude: 12.0000,
      longitude: 79.8300,
    },
  ];

  // Trip operations
  async getTrips(): Promise<Trip[]> {
    if (!this.isConnected || !supabase) {
      return this.mockTrips;
    }

    try {
      const { data, error } = await supabase
        .from('trips')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      
      // Map database trips to Trip interface format
      const mappedTrips: Trip[] = (data || []).map((trip: any) => {
        // Parse photos from database (they might be stored as JSON string)
        let photos = [];
        if (trip.photos) {
          if (typeof trip.photos === 'string') {
            try {
              photos = JSON.parse(trip.photos);
            } catch (e) {
              console.warn('Failed to parse photos:', trip.photos);
              photos = [];
            }
          } else if (Array.isArray(trip.photos)) {
            photos = trip.photos;
          }
        }

        return {
          id: trip.id,
          destination: trip.title, // Map title to destination
          type: trip.is_public ? 'International Trip' : 'Domestic Trip', // Map is_public to type
          plan: trip.description || 'Plan : From Database',
          companion: `With ${trip.travelers_count} ${trip.travelers_count === 1 ? 'Person' : 'People'}`,
          image: photos.length > 0 
            ? photos[0] // Use first photo from database
            : getDefaultImageForTrip(trip.title), // Fallback to default based on trip type
          color: trip.status === 'booked' ? '#4ECDC4' : trip.status === 'planned' ? '#FF6B6B' : '#96CEB4', // Status-based color
          created_at: trip.created_at,
          updated_at: trip.updated_at,
        };
      });
      
      return mappedTrips;
    } catch (error) {
      console.warn('Failed to fetch trips from database, using mock data:', error);
      return this.mockTrips;
    }
  }

  async createTrip(trip: Omit<Trip, 'id' | 'created_at' | 'updated_at'>): Promise<Trip> {
    if (!this.isConnected || !supabase) {
      const newTrip: Trip = {
        ...trip,
        id: Date.now().toString(),
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
      this.mockTrips.unshift(newTrip);
      return newTrip;
    }

    try {
      // Convert Trip interface to database format
      const dbTrip = {
        title: trip.destination,
        description: trip.plan,
        is_public: trip.type === 'International Trip',
        travelers_count: parseInt(trip.companion.match(/\d+/)?.[0] || '1'),
        status: 'planned',
        budget: 0,
        currency: 'USD',
        start_date: new Date().toISOString().split('T')[0],
        end_date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        photos: trip.photos || [getDefaultImageForTrip(trip.destination)], // Include photos
      };

      const { data, error } = await supabase
        .from('trips')
        .insert([dbTrip] as any)
        .select()
        .single();

      if (error) throw error;
      
      // Map back to Trip interface
      const mappedTrip: Trip = {
        id: (data as any).id,
        destination: (data as any).title,
        type: (data as any).is_public ? 'International Trip' : 'Domestic Trip',
        plan: (data as any).description || 'Plan : From Database',
        companion: `With ${(data as any).travelers_count} ${(data as any).travelers_count === 1 ? 'Person' : 'People'}`,
        image: (data as any).photos && (data as any).photos.length > 0 
          ? (data as any).photos[0] 
          : trip.image,
        photos: (data as any).photos || [trip.image],
        color: trip.color,
        created_at: (data as any).created_at,
        updated_at: (data as any).updated_at,
      };
      
      return mappedTrip;
    } catch (error) {
      console.warn('Failed to create trip in database:', error);
      throw error;
    }
  }

  // Location operations
  async getLocations(): Promise<Location[]> {
    if (!this.isConnected || !supabase) {
      return this.mockLocations;
    }

    try {
      const { data, error } = await supabase
        .from('attractions')
        .select('*')
        .limit(20);

      if (error) throw error;
      return data || [];
    } catch (error) {
      console.warn('Failed to fetch locations from database, using mock data:', error);
      return this.mockLocations;
    }
  }

  // Connection status
  getConnectionStatus(): boolean {
    return this.isConnected;
  }

  // Force connection check
  async refreshConnection(): Promise<boolean> {
    await this.checkConnection();
    return this.isConnected;
  }
}

// Export singleton instance
export const dataService = new DataService();
export default dataService;
