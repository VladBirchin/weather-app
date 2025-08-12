import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface ForecastCardProps {
  time: string;
  temperature: number;
  description: string;
  icon?: string;
  isActive?: boolean;
}

export default function ForecastCard({ 
  time, 
  temperature, 
  description, 
  icon, 
  isActive = false 
}: ForecastCardProps) {
  const getWeatherIcon = (desc: string) => {
    const descLower = desc.toLowerCase();
    if (descLower.includes('clear')) return 'sunny';
    if (descLower.includes('cloud')) return 'cloudy';
    if (descLower.includes('rain')) return 'rainy';
    if (descLower.includes('snow')) return 'snow';
    if (descLower.includes('thunder')) return 'thunderstorm';
    return 'partly-sunny';
  };

  return (
    <View style={[styles.card, isActive && styles.activeCard]}>
      <Text style={[styles.time, isActive && styles.activeText]}>{time}</Text>
      
      <View style={styles.iconContainer}>
        {icon ? (
          <Ionicons 
            name={getWeatherIcon(description) as any} 
            size={32} 
            color={isActive ? '#4A90E2' : '#666'} 
          />
        ) : (
          <Ionicons 
            name={getWeatherIcon(description) as any} 
            size={32} 
            color={isActive ? '#4A90E2' : '#666'} 
          />
        )}
      </View>
      
      <Text style={[styles.temperature, isActive && styles.activeText]}>
        {Math.round(temperature)}°
      </Text>
      
      <Text style={[styles.description, isActive && styles.activeDescription]}>
        {description}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginRight: 12,
    alignItems: 'center',
    minWidth: 90,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  activeCard: {
    borderColor: '#4A90E2',
    backgroundColor: '#F0F8FF',
    shadowColor: '#4A90E2',
    shadowOpacity: 0.2,
  },
  time: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
    marginBottom: 12,
    textAlign: 'center',
  },
  activeText: {
    color: '#4A90E2',
    fontWeight: '700',
  },
  iconContainer: {
    marginBottom: 12,
  },
  temperature: {
    fontSize: 20,
    fontWeight: '700',
    color: '#222',
    marginBottom: 8,
  },
  description: {
    fontSize: 11,
    color: '#888',
    textAlign: 'center',
    textTransform: 'capitalize',
    lineHeight: 14,
  },
  activeDescription: {
    color: '#4A90E2',
    fontWeight: '500',
  },
}); 