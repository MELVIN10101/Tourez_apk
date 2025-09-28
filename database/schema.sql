-- Tourez Travel App Database Schema
-- Supabase PostgreSQL Database Design

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- =============================================
-- CORE USER MANAGEMENT
-- =============================================

-- Users table (extends Supabase auth.users)
CREATE TABLE public.users (
    id UUID REFERENCES auth.users(id) PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    full_name VARCHAR(255),
    avatar_url TEXT,
    phone VARCHAR(20),
    date_of_birth DATE,
    nationality VARCHAR(100),
    preferences JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    is_active BOOLEAN DEFAULT true
);

-- User preferences table
CREATE TABLE public.user_preferences (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
    theme VARCHAR(20) DEFAULT 'light' CHECK (theme IN ('light', 'dark')),
    language VARCHAR(10) DEFAULT 'en',
    currency VARCHAR(3) DEFAULT 'USD',
    notifications_enabled BOOLEAN DEFAULT true,
    email_notifications BOOLEAN DEFAULT true,
    push_notifications BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =============================================
-- LOCATION & DESTINATION MANAGEMENT
-- =============================================

-- Countries table
CREATE TABLE public.countries (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    code VARCHAR(3) UNIQUE NOT NULL,
    continent VARCHAR(100),
    currency VARCHAR(3),
    language VARCHAR(100),
    flag_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Cities table
CREATE TABLE public.cities (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    country_id UUID REFERENCES public.countries(id) ON DELETE CASCADE,
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    timezone VARCHAR(50),
    population INTEGER,
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tourist attractions/places
CREATE TABLE public.attractions (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    city_id UUID REFERENCES public.cities(id) ON DELETE CASCADE,
    category VARCHAR(100) NOT NULL, -- 'monument', 'museum', 'park', 'beach', 'mountain', etc.
    description TEXT,
    address TEXT,
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    rating DECIMAL(3, 2) DEFAULT 0.0,
    review_count INTEGER DEFAULT 0,
    price_range VARCHAR(20), -- 'free', 'low', 'medium', 'high'
    opening_hours JSONB,
    contact_info JSONB,
    images TEXT[],
    tags TEXT[],
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =============================================
-- TRIP MANAGEMENT
-- =============================================

-- Trips table
CREATE TABLE public.trips (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    budget DECIMAL(10, 2),
    currency VARCHAR(3) DEFAULT 'USD',
    travelers_count INTEGER DEFAULT 1,
    status VARCHAR(20) DEFAULT 'planned' CHECK (status IN ('planned', 'booked', 'in_progress', 'completed', 'cancelled')),
    is_public BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Trip destinations (many-to-many relationship)
CREATE TABLE public.trip_destinations (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    trip_id UUID REFERENCES public.trips(id) ON DELETE CASCADE,
    city_id UUID REFERENCES public.cities(id) ON DELETE CASCADE,
    arrival_date DATE,
    departure_date DATE,
    order_index INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Trip activities
CREATE TABLE public.trip_activities (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    trip_id UUID REFERENCES public.trips(id) ON DELETE CASCADE,
    attraction_id UUID REFERENCES public.attractions(id) ON DELETE CASCADE,
    activity_date DATE NOT NULL,
    start_time TIME,
    end_time TIME,
    notes TEXT,
    cost DECIMAL(10, 2),
    currency VARCHAR(3) DEFAULT 'USD',
    status VARCHAR(20) DEFAULT 'planned' CHECK (status IN ('planned', 'booked', 'completed', 'cancelled')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =============================================
-- BOOKING & PAYMENT MANAGEMENT
-- =============================================

-- Bookings table
CREATE TABLE public.bookings (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
    trip_id UUID REFERENCES public.trips(id) ON DELETE CASCADE,
    booking_type VARCHAR(50) NOT NULL, -- 'hotel', 'flight', 'activity', 'transport'
    provider_name VARCHAR(255),
    provider_booking_id VARCHAR(255),
    item_name VARCHAR(255) NOT NULL,
    item_description TEXT,
    booking_date DATE NOT NULL,
    check_in_date DATE,
    check_out_date DATE,
    amount DECIMAL(10, 2) NOT NULL,
    currency VARCHAR(3) DEFAULT 'USD',
    status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'cancelled', 'completed')),
    payment_status VARCHAR(20) DEFAULT 'pending' CHECK (payment_status IN ('pending', 'paid', 'refunded', 'failed')),
    booking_details JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =============================================
-- REVIEWS & RATINGS
-- =============================================

-- Reviews table
CREATE TABLE public.reviews (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
    attraction_id UUID REFERENCES public.attractions(id) ON DELETE CASCADE,
    trip_id UUID REFERENCES public.trips(id) ON DELETE CASCADE,
    rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
    title VARCHAR(255),
    comment TEXT,
    images TEXT[],
    is_verified BOOLEAN DEFAULT false,
    helpful_count INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =============================================
-- CONTENT MANAGEMENT
-- =============================================

-- Trip combos and deals
CREATE TABLE public.trip_combos (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    original_price DECIMAL(10, 2) NOT NULL,
    discounted_price DECIMAL(10, 2) NOT NULL,
    currency VARCHAR(3) DEFAULT 'USD',
    discount_percentage DECIMAL(5, 2),
    valid_from DATE NOT NULL,
    valid_until DATE NOT NULL,
    max_travelers INTEGER,
    destinations JSONB, -- Array of destination IDs
    inclusions TEXT[],
    exclusions TEXT[],
    terms_conditions TEXT,
    images TEXT[],
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Festive events and highlights
CREATE TABLE public.festive_events (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    subtitle VARCHAR(255),
    description TEXT,
    city_id UUID REFERENCES public.cities(id) ON DELETE CASCADE,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    event_type VARCHAR(100), -- 'festival', 'holiday', 'celebration', 'cultural'
    images TEXT[],
    highlights TEXT[],
    participation_info TEXT,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Travel themes
CREATE TABLE public.travel_themes (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    description TEXT,
    icon_url TEXT,
    color_code VARCHAR(7), -- Hex color code
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =============================================
-- COMMUNITY & SOCIAL FEATURES
-- =============================================

-- User follows (for community features)
CREATE TABLE public.user_follows (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    follower_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
    following_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(follower_id, following_id)
);

-- Trip shares (when users share their trips)
CREATE TABLE public.trip_shares (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    trip_id UUID REFERENCES public.trips(id) ON DELETE CASCADE,
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
    share_type VARCHAR(20) DEFAULT 'public' CHECK (share_type IN ('public', 'followers', 'private')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =============================================
-- BLOCKCHAIN INTEGRATION (Future)
-- =============================================

-- Blockchain wallets (for future integration)
CREATE TABLE public.user_wallets (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
    wallet_address VARCHAR(255) UNIQUE NOT NULL,
    wallet_type VARCHAR(50) NOT NULL, -- 'ethereum', 'polygon', 'binance'
    is_verified BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- NFT collections (for future integration)
CREATE TABLE public.nft_collections (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    contract_address VARCHAR(255),
    blockchain VARCHAR(50),
    total_supply INTEGER,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =============================================
-- INDEXES FOR PERFORMANCE
-- =============================================

-- User indexes
CREATE INDEX idx_users_email ON public.users(email);
CREATE INDEX idx_users_created_at ON public.users(created_at);

-- Location indexes
CREATE INDEX idx_cities_country_id ON public.cities(country_id);
CREATE INDEX idx_cities_name ON public.cities(name);
CREATE INDEX idx_attractions_city_id ON public.attractions(city_id);
CREATE INDEX idx_attractions_category ON public.attractions(category);
CREATE INDEX idx_attractions_rating ON public.attractions(rating);

-- Trip indexes
CREATE INDEX idx_trips_user_id ON public.trips(user_id);
CREATE INDEX idx_trips_status ON public.trips(status);
CREATE INDEX idx_trips_dates ON public.trips(start_date, end_date);
CREATE INDEX idx_trip_destinations_trip_id ON public.trip_destinations(trip_id);
CREATE INDEX idx_trip_activities_trip_id ON public.trip_activities(trip_id);

-- Booking indexes
CREATE INDEX idx_bookings_user_id ON public.bookings(user_id);
CREATE INDEX idx_bookings_trip_id ON public.bookings(trip_id);
CREATE INDEX idx_bookings_status ON public.bookings(status);

-- Review indexes
CREATE INDEX idx_reviews_attraction_id ON public.reviews(attraction_id);
CREATE INDEX idx_reviews_user_id ON public.reviews(user_id);
CREATE INDEX idx_reviews_rating ON public.reviews(rating);

-- =============================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- =============================================

-- Enable RLS on all tables
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_preferences ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.trips ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.trip_destinations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.trip_activities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_follows ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.trip_shares ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_wallets ENABLE ROW LEVEL SECURITY;

-- Users can only see and modify their own data
CREATE POLICY "Users can view own profile" ON public.users
    FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON public.users
    FOR UPDATE USING (auth.uid() = id);

-- User preferences policies
CREATE POLICY "Users can manage own preferences" ON public.user_preferences
    FOR ALL USING (auth.uid() = user_id);

-- Trip policies
CREATE POLICY "Users can view own trips" ON public.trips
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own trips" ON public.trips
    FOR ALL USING (auth.uid() = user_id);

-- Trip destinations policies
CREATE POLICY "Users can manage own trip destinations" ON public.trip_destinations
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM public.trips 
            WHERE trips.id = trip_destinations.trip_id 
            AND trips.user_id = auth.uid()
        )
    );

-- Trip activities policies
CREATE POLICY "Users can manage own trip activities" ON public.trip_activities
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM public.trips 
            WHERE trips.id = trip_activities.trip_id 
            AND trips.user_id = auth.uid()
        )
    );

-- Booking policies
CREATE POLICY "Users can manage own bookings" ON public.bookings
    FOR ALL USING (auth.uid() = user_id);

-- Review policies
CREATE POLICY "Users can manage own reviews" ON public.reviews
    FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Anyone can view reviews" ON public.reviews
    FOR SELECT USING (true);

-- User follows policies
CREATE POLICY "Users can manage own follows" ON public.user_follows
    FOR ALL USING (auth.uid() = follower_id);

-- Trip shares policies
CREATE POLICY "Users can manage own trip shares" ON public.trip_shares
    FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Public trip shares are viewable" ON public.trip_shares
    FOR SELECT USING (share_type = 'public');

-- Wallet policies
CREATE POLICY "Users can manage own wallets" ON public.user_wallets
    FOR ALL USING (auth.uid() = user_id);

-- =============================================
-- FUNCTIONS AND TRIGGERS
-- =============================================

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Apply updated_at triggers to relevant tables
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON public.users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_user_preferences_updated_at BEFORE UPDATE ON public.user_preferences
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_trips_updated_at BEFORE UPDATE ON public.trips
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_attractions_updated_at BEFORE UPDATE ON public.attractions
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_trip_activities_updated_at BEFORE UPDATE ON public.trip_activities
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_bookings_updated_at BEFORE UPDATE ON public.bookings
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_reviews_updated_at BEFORE UPDATE ON public.reviews
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_trip_combos_updated_at BEFORE UPDATE ON public.trip_combos
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_festive_events_updated_at BEFORE UPDATE ON public.festive_events
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_user_wallets_updated_at BEFORE UPDATE ON public.user_wallets
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- =============================================
-- SAMPLE DATA INSERTION
-- =============================================

-- Insert sample countries
INSERT INTO public.countries (name, code, continent, currency, language) VALUES
('United States', 'USA', 'North America', 'USD', 'English'),
('India', 'IND', 'Asia', 'INR', 'Hindi'),
('France', 'FRA', 'Europe', 'EUR', 'French'),
('Japan', 'JPN', 'Asia', 'JPY', 'Japanese'),
('Australia', 'AUS', 'Oceania', 'AUD', 'English'),
('Brazil', 'BRA', 'South America', 'BRL', 'Portuguese'),
('Italy', 'ITA', 'Europe', 'EUR', 'Italian'),
('Spain', 'ESP', 'Europe', 'EUR', 'Spanish'),
('Thailand', 'THA', 'Asia', 'THB', 'Thai'),
('United Kingdom', 'GBR', 'Europe', 'GBP', 'English');

-- Insert sample cities
INSERT INTO public.cities (name, country_id, latitude, longitude, timezone, population) VALUES
('New York', (SELECT id FROM public.countries WHERE code = 'USA'), 40.7128, -74.0060, 'America/New_York', 8336817),
('Mumbai', (SELECT id FROM public.countries WHERE code = 'IND'), 19.0760, 72.8777, 'Asia/Kolkata', 12478447),
('Paris', (SELECT id FROM public.countries WHERE code = 'FRA'), 48.8566, 2.3522, 'Europe/Paris', 2161000),
('Tokyo', (SELECT id FROM public.countries WHERE code = 'JPN'), 35.6762, 139.6503, 'Asia/Tokyo', 13929286),
('Sydney', (SELECT id FROM public.countries WHERE code = 'AUS'), -33.8688, 151.2093, 'Australia/Sydney', 5312163),
('Rio de Janeiro', (SELECT id FROM public.countries WHERE code = 'BRA'), -22.9068, -43.1729, 'America/Sao_Paulo', 6747815),
('Rome', (SELECT id FROM public.countries WHERE code = 'ITA'), 41.9028, 12.4964, 'Europe/Rome', 2873000),
('Barcelona', (SELECT id FROM public.countries WHERE code = 'ESP'), 41.3851, 2.1734, 'Europe/Madrid', 1620343),
('Bangkok', (SELECT id FROM public.countries WHERE code = 'THA'), 13.7563, 100.5018, 'Asia/Bangkok', 10539000),
('London', (SELECT id FROM public.countries WHERE code = 'GBR'), 51.5074, -0.1278, 'Europe/London', 8982000);

-- Insert sample travel themes
INSERT INTO public.travel_themes (name, description, color_code) VALUES
('Family', 'Perfect for family vacations with kids', '#FF6B6B'),
('Honeymoon', 'Romantic getaways for couples', '#4ECDC4'),
('Luxe Holidays', 'Luxury travel experiences', '#45B7D1'),
('Group Tours', 'Group travel packages', '#96CEB4'),
('Senior Group Tours', 'Specialized tours for senior travelers', '#FECA57'),
('Adventure', 'Adventure and outdoor activities', '#FF9FF3'),
('Cultural', 'Cultural and historical experiences', '#54A0FF'),
('Beach', 'Beach and coastal destinations', '#5F27CD'),
('Mountain', 'Mountain and hiking destinations', '#00D2D3'),
('City Break', 'Short city getaways', '#FF9F43');

-- Insert sample attractions
INSERT INTO public.attractions (name, city_id, category, description, latitude, longitude, rating, review_count, price_range, images, tags) VALUES
('Eiffel Tower', (SELECT id FROM public.cities WHERE name = 'Paris'), 'monument', 'Iconic iron tower in Paris', 48.8584, 2.2945, 4.6, 125000, 'medium', ARRAY['https://example.com/eiffel1.jpg'], ARRAY['landmark', 'architecture', 'romantic']),
('Times Square', (SELECT id FROM public.cities WHERE name = 'New York'), 'landmark', 'Famous commercial intersection', 40.7580, -73.9855, 4.2, 89000, 'free', ARRAY['https://example.com/times1.jpg'], ARRAY['shopping', 'entertainment', 'nightlife']),
('Taj Mahal', (SELECT id FROM public.cities WHERE name = 'Mumbai'), 'monument', 'White marble mausoleum', 27.1751, 78.0421, 4.8, 156000, 'low', ARRAY['https://example.com/taj1.jpg'], ARRAY['unesco', 'architecture', 'romantic']),
('Senso-ji Temple', (SELECT id FROM public.cities WHERE name = 'Tokyo'), 'religious', 'Ancient Buddhist temple', 35.7148, 139.7967, 4.4, 67000, 'free', ARRAY['https://example.com/senso1.jpg'], ARRAY['temple', 'culture', 'traditional']),
('Sydney Opera House', (SELECT id FROM public.cities WHERE name = 'Sydney'), 'monument', 'Iconic performing arts venue', -33.8568, 151.2153, 4.5, 98000, 'medium', ARRAY['https://example.com/opera1.jpg'], ARRAY['architecture', 'performing-arts', 'harbor']);

-- Insert sample trip combos
INSERT INTO public.trip_combos (title, description, original_price, discounted_price, discount_percentage, valid_from, valid_until, max_travelers, destinations, inclusions, exclusions, images) VALUES
('European Grand Tour', 'Explore the best of Europe in 14 days', 3500.00, 2800.00, 20.00, '2024-01-01', '2024-12-31', 8, 
 '["Paris", "Rome", "Barcelona", "London"]'::jsonb, 
 ARRAY['Flights', 'Hotels', 'Breakfast', 'City tours', 'Museum passes'], 
 ARRAY['Lunch', 'Dinner', 'Personal expenses', 'Travel insurance'], 
 ARRAY['https://example.com/europe1.jpg']),
('Asian Adventure', 'Discover the wonders of Asia', 2200.00, 1760.00, 20.00, '2024-01-01', '2024-12-31', 6,
 '["Tokyo", "Bangkok", "Mumbai"]'::jsonb,
 ARRAY['Flights', 'Hotels', 'Breakfast', 'Temple visits', 'Cultural shows'],
 ARRAY['Lunch', 'Dinner', 'Shopping', 'Optional activities'],
 ARRAY['https://example.com/asia1.jpg']);

-- Insert sample festive events
INSERT INTO public.festive_events (title, subtitle, description, city_id, start_date, end_date, event_type, images, highlights) VALUES
('Easter Week in Seville', 'SEMANA SANTA', 'An awe-inspiring week of passionate processions and vibrant traditions marking Holy Week.', 
 (SELECT id FROM public.cities WHERE name = 'Barcelona'), '2026-03-27', '2026-04-05', 'festival',
 ARRAY['https://example.com/easter1.jpg'],
 ARRAY['Religious processions', 'Traditional costumes', 'Local cuisine', 'Cultural performances']),
('Cherry Blossom Festival', 'HANAMI', 'Celebrate the beauty of cherry blossoms in Tokyo', 
 (SELECT id FROM public.cities WHERE name = 'Tokyo'), '2024-03-20', '2024-04-15', 'festival',
 ARRAY['https://example.com/cherry1.jpg'],
 ARRAY['Cherry blossom viewing', 'Traditional tea ceremonies', 'Street food', 'Cultural events']);

COMMIT;
