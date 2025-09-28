import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { supabase, isSupabaseConnected } from '../lib/supabase';

interface DatabaseStatusProps {
  onConnectionChange?: (isConnected: boolean) => void;
}

const DatabaseStatus: React.FC<DatabaseStatusProps> = ({ onConnectionChange }) => {
  const [isConnected, setIsConnected] = useState<boolean | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const testConnection = async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      // First check if Supabase is configured
      if (!isSupabaseConnected || !supabase) {
        throw new Error('Supabase not configured. Please set up your environment variables.');
      }

      // Test basic connection
      const { data, error } = await supabase
        .from('countries')
        .select('count')
        .limit(1);
      
      if (error) {
        throw error;
      }
      
      setIsConnected(true);
      onConnectionChange?.(true);
    } catch (err: any) {
      console.error('Database connection error:', err);
      setError(err.message || 'Connection failed');
      setIsConnected(false);
      onConnectionChange?.(false);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    testConnection();
  }, []);

  const getStatusColor = () => {
    if (isLoading) return '#FFA500';
    if (isConnected === true) return '#4CAF50';
    if (isConnected === false) return '#F44336';
    return '#9E9E9E';
  };

  const getStatusText = () => {
    if (isLoading) return 'Testing...';
    if (isConnected === true) return 'Connected';
    if (isConnected === false) return 'Disconnected';
    return 'Unknown';
  };

  const getStatusIcon = () => {
    if (isLoading) return 'hourglass-outline';
    if (isConnected === true) return 'checkmark-circle';
    if (isConnected === false) return 'close-circle';
    return 'help-circle';
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity 
        style={[styles.statusButton, { borderColor: getStatusColor() }]}
        onPress={testConnection}
        disabled={isLoading}
      >
        <Ionicons 
          name={getStatusIcon() as any} 
          size={16} 
          color={getStatusColor()} 
        />
        <Text style={[styles.statusText, { color: getStatusColor() }]}>
          DB: {getStatusText()}
        </Text>
      </TouchableOpacity>
      
      {error && (
        <Text style={styles.errorText} numberOfLines={2}>
          {error}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: 8,
  },
  statusButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 6,
  },
  errorText: {
    fontSize: 10,
    color: '#F44336',
    textAlign: 'center',
    marginTop: 4,
    paddingHorizontal: 8,
  },
});

export default DatabaseStatus;
