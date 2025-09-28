# Tourez Travel App - Database Setup Guide

## Quick Start

### 1. Create Supabase Project
1. Go to [supabase.com](https://supabase.com)
2. Create a new project
3. Note down your project URL and anon key

### 2. Install Dependencies
```bash
npm install @supabase/supabase-js
```

### 3. Configure Environment
```bash
# Copy the example environment file
cp env.example .env

# Edit .env with your Supabase credentials
EXPO_PUBLIC_SUPABASE_URL=your-project-url
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### 4. Apply Database Schema
1. Go to your Supabase dashboard
2. Navigate to SQL Editor
3. Copy and paste the contents of `schema.sql`
4. Run the SQL script

### 5. Verify Setup
```typescript
import { supabase } from './src/lib/supabase';

// Test connection
const { data, error } = await supabase
  .from('countries')
  .select('*')
  .limit(1);

console.log('Database connected:', !error);
```

## Detailed Setup

### Database Schema Overview

The database is designed with the following structure:

```
Core Tables:
├── users (extends auth.users)
├── user_preferences
├── countries
├── cities
├── attractions
├── trips
├── trip_destinations
├── trip_activities
├── bookings
├── reviews
├── trip_combos
├── festive_events
├── travel_themes
├── user_follows
├── trip_shares
└── user_wallets (blockchain ready)
```

### Key Features

#### Security
- **Row Level Security (RLS)** enabled on all user data
- **JWT authentication** with Supabase Auth
- **Data isolation** - users only see their own data
- **Public data** accessible to all users

#### Performance
- **Optimized indexes** on frequently queried columns
- **JSONB columns** for flexible data storage
- **Efficient foreign key relationships**
- **Query optimization** for common use cases

#### Scalability
- **UUID primary keys** for distributed systems
- **Microservices ready** architecture
- **Blockchain compatible** for future Web3 features

### Sample Data

The schema includes sample data for:
- 10 countries with major cities
- 5 popular attractions with ratings
- 2 travel themes
- 2 trip combos with discounts
- 2 festive events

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
  .eq('user_id', userId);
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
  .gte('rating', 4.0);
```

#### Get Trip Combos
```typescript
const { data: combos } = await supabase
  .from('trip_combos')
  .select('*')
  .gte('valid_until', new Date().toISOString())
  .eq('is_active', true);
```

### API Integration

#### TypeScript Support
```typescript
import { Database } from './src/types/database';
import { supabase } from './src/lib/supabase';

// Fully typed database operations
const { data: user } = await supabase
  .from('users')
  .select('*')
  .eq('id', userId)
  .single();
```

#### Service Layer
```typescript
import { SupabaseService } from './src/lib/supabase';

// Use the service layer for common operations
const trips = await SupabaseService.getUserTrips(userId);
const attractions = await SupabaseService.searchAttractions('Paris');
```

### Testing

#### Unit Tests
```typescript
// Test database operations
describe('SupabaseService', () => {
  it('should create a trip', async () => {
    const trip = await SupabaseService.createTrip({
      user_id: 'test-user-id',
      title: 'Test Trip',
      start_date: '2024-01-01',
      end_date: '2024-01-07',
    });
    
    expect(trip).toBeDefined();
    expect(trip.title).toBe('Test Trip');
  });
});
```

#### Integration Tests
```typescript
// Test with real Supabase instance
describe('Database Integration', () => {
  it('should connect to database', async () => {
    const { data, error } = await supabase
      .from('countries')
      .select('*')
      .limit(1);
    
    expect(error).toBeNull();
    expect(data).toBeDefined();
  });
});
```

### Monitoring

#### Health Checks
```sql
-- Check table sizes
SELECT 
  schemaname,
  tablename,
  pg_size_pretty(pg_total_relation_size(schemaname||'.'||tablename)) as size
FROM pg_tables 
WHERE schemaname = 'public'
ORDER BY pg_total_relation_size(schemaname||'.'||tablename) DESC;
```

#### Performance Monitoring
```sql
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

### Troubleshooting

#### Common Issues

1. **RLS Policy Errors**
   - Check user authentication
   - Verify policy definitions
   - Ensure user has proper permissions

2. **Performance Issues**
   - Review query plans
   - Add missing indexes
   - Optimize complex queries

3. **Data Consistency**
   - Check foreign key constraints
   - Verify data types
   - Ensure proper relationships

#### Debug Mode
```typescript
// Enable debug logging
const supabase = createClient(url, key, {
  auth: {
    debug: true,
  },
});
```

### Backup & Recovery

#### Automated Backups
- Supabase provides daily automated backups
- Point-in-time recovery available
- Cross-region replication for disaster recovery

#### Manual Backup
```sql
-- Export specific table
COPY (SELECT * FROM trips) TO '/tmp/trips_backup.csv' WITH CSV HEADER;
```

### Scaling

#### Performance Optimization
- Use connection pooling
- Implement query caching
- Optimize database indexes
- Consider read replicas

#### Future Enhancements
- **Blockchain Integration**: Wallet management, NFT support
- **Real-time Features**: Live updates, notifications
- **Advanced Analytics**: User behavior tracking
- **Multi-tenant Support**: B2B features

### Security Best Practices

1. **Always use RLS policies**
2. **Validate input data**
3. **Use parameterized queries**
4. **Implement rate limiting**
5. **Monitor access logs**
6. **Regular security audits**

### Support

- **Supabase Documentation**: https://supabase.com/docs
- **PostgreSQL Documentation**: https://www.postgresql.org/docs/
- **Community Support**: Supabase Discord
- **Professional Support**: Supabase Pro

---

*This database setup provides a solid foundation for the Tourez travel app with room for future growth and blockchain integration.*
