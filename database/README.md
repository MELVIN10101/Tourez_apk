# Tourez Travel App - Database Design

## Overview
This database schema is designed for the Tourez travel app using Supabase (PostgreSQL). It supports all current features and is prepared for future blockchain integration.

## Database Architecture

### Core Principles
- **Microservices Ready**: Each feature area can be independently managed
- **Scalable**: Designed to handle millions of users and trips
- **Secure**: Row Level Security (RLS) policies for data protection
- **Blockchain Compatible**: Ready for future Web3 integration
- **Performance Optimized**: Proper indexing and query optimization

## Schema Structure

### 1. User Management
```
users (extends auth.users)
├── user_preferences
└── user_wallets (blockchain ready)
```

### 2. Location & Destinations
```
countries
├── cities
    └── attractions
```

### 3. Trip Management
```
trips
├── trip_destinations (many-to-many)
└── trip_activities
```

### 4. Booking & Payments
```
bookings
└── payment_transactions (future)
```

### 5. Content & Marketing
```
trip_combos
├── festive_events
└── travel_themes
```

### 6. Community Features
```
user_follows
├── trip_shares
└── reviews
```

### 7. Blockchain Integration (Future)
```
user_wallets
├── nft_collections
└── blockchain_transactions
```

## Key Features

### Security
- **Row Level Security (RLS)** enabled on all user data tables
- **JWT-based authentication** with Supabase Auth
- **Data isolation** - users can only access their own data
- **Public data** (attractions, cities) accessible to all

### Performance
- **Optimized indexes** on frequently queried columns
- **JSONB columns** for flexible data storage
- **Efficient foreign key relationships**
- **Query optimization** for common use cases

### Scalability
- **UUID primary keys** for distributed systems
- **Partitioning ready** for large tables
- **Microservices architecture** support
- **API-first design** for frontend integration

## Database Setup Instructions

### 1. Create Supabase Project
```bash
# Install Supabase CLI
npm install -g supabase

# Initialize project
supabase init

# Start local development
supabase start
```

### 2. Apply Schema
```bash
# Apply the schema
supabase db reset --db-url "your-supabase-url"

# Or apply specific migration
supabase migration up
```

### 3. Configure RLS Policies
The schema includes comprehensive RLS policies that:
- Allow users to manage their own data
- Enable public access to attractions and cities
- Secure sensitive information like bookings and payments

### 4. Set up Authentication
```sql
-- Enable email authentication
UPDATE auth.users SET email_confirmed_at = NOW() WHERE email = 'user@example.com';

-- Create user profiles
INSERT INTO public.users (id, email, full_name) 
SELECT id, email, raw_user_meta_data->>'full_name' 
FROM auth.users;
```

## API Integration

### TypeScript Types
```typescript
// Generated from Supabase schema
interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          email: string;
          full_name: string | null;
          avatar_url: string | null;
          // ... other fields
        };
        Insert: {
          id: string;
          email: string;
          full_name?: string | null;
          // ... other fields
        };
        Update: {
          id?: string;
          email?: string;
          full_name?: string | null;
          // ... other fields
        };
      };
      // ... other tables
    };
  };
}
```

### Common Queries

#### Get User Trips
```typescript
const { data: trips } = await supabase
  .from('trips')
  .select(`
    *,
    trip_destinations (
      city_id,
      cities (name, country_id, countries (name))
    )
  `)
  .eq('user_id', userId)
  .order('created_at', { ascending: false });
```

#### Search Attractions
```typescript
const { data: attractions } = await supabase
  .from('attractions')
  .select(`
    *,
    cities (name, countries (name))
  `)
  .textSearch('name', searchTerm)
  .gte('rating', minRating)
  .limit(20);
```

#### Get Trip Combos
```typescript
const { data: combos } = await supabase
  .from('trip_combos')
  .select('*')
  .gte('valid_until', new Date().toISOString())
  .eq('is_active', true)
  .order('discount_percentage', { ascending: false });
```

## Data Relationships

### Trip Planning Flow
```
User creates Trip
├── Adds Trip Destinations (cities)
├── Adds Trip Activities (attractions)
├── Creates Bookings (hotels, flights)
└── Writes Reviews (after completion)
```

### Content Discovery Flow
```
User browses content
├── Views Trip Combos (deals)
├── Explores Festive Events
├── Searches Attractions by theme
└── Follows other users
```

## Performance Considerations

### Indexing Strategy
- **Primary keys**: UUID with B-tree indexes
- **Foreign keys**: B-tree indexes for joins
- **Search columns**: GIN indexes for text search
- **Date columns**: B-tree indexes for range queries
- **JSONB columns**: GIN indexes for flexible queries

### Query Optimization
- Use `SELECT` with specific columns
- Implement pagination with `LIMIT` and `OFFSET`
- Use `EXPLAIN ANALYZE` for query optimization
- Consider materialized views for complex aggregations

## Monitoring & Maintenance

### Health Checks
```sql
-- Check table sizes
SELECT 
  schemaname,
  tablename,
  pg_size_pretty(pg_total_relation_size(schemaname||'.'||tablename)) as size
FROM pg_tables 
WHERE schemaname = 'public'
ORDER BY pg_total_relation_size(schemaname||'.'||tablename) DESC;

-- Check index usage
SELECT 
  schemaname,
  tablename,
  indexname,
  idx_scan,
  idx_tup_read,
  idx_tup_fetch
FROM pg_stat_user_indexes 
WHERE schemaname = 'public'
ORDER BY idx_scan DESC;
```

### Backup Strategy
- **Daily automated backups** via Supabase
- **Point-in-time recovery** capability
- **Cross-region replication** for disaster recovery
- **Regular restore testing**

## Future Enhancements

### Blockchain Integration
- **Wallet management** for crypto payments
- **NFT collections** for travel achievements
- **Smart contracts** for automated bookings
- **Token rewards** for user engagement

### Advanced Features
- **Real-time notifications** with Supabase Realtime
- **Advanced analytics** with custom functions
- **Machine learning** integration for recommendations
- **Multi-tenant support** for B2B features

## Migration Guide

### Version 1.0 (Current)
- Basic user management
- Trip planning and booking
- Content management
- Community features

### Version 2.0 (Planned)
- Blockchain wallet integration
- NFT support
- Advanced analytics
- Real-time features

### Version 3.0 (Future)
- AI-powered recommendations
- Multi-tenant architecture
- Advanced payment processing
- Global scaling

## Troubleshooting

### Common Issues
1. **RLS Policy Errors**: Check user authentication and policy definitions
2. **Performance Issues**: Review query plans and add missing indexes
3. **Data Consistency**: Ensure foreign key constraints are properly set
4. **Migration Failures**: Check for data type mismatches and constraints

### Support
- **Supabase Documentation**: https://supabase.com/docs
- **PostgreSQL Documentation**: https://www.postgresql.org/docs/
- **Database Design Best Practices**: Internal documentation

---

*This database design supports the Tourez travel app's current requirements while being prepared for future blockchain integration and scaling needs.*
