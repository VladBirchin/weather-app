import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import CustomHeader from '../components/CustomHeader';
import ErrorMessage from '../components/ErrorMessage';
import LoadingSpinner from '../components/LoadingSpinner';
import WeatherCard from '../components/WeatherCard';
import { useWeather } from '../hooks/useWeather';
import { useWeatherStore } from '../store/weatherStore';

export default function HomeScreen() {
  const router = useRouter();
  const { currentWeather, forecast, loading, error } = useWeather();
  const { offline } = useWeatherStore();

  if (loading) return <LoadingSpinner message="Loading weather data..." />;
  if (error && !currentWeather) return <ErrorMessage message={error} />;

  return (
    <View style={styles.container}>
      <CustomHeader showBack={false} />
      
      <View style={styles.content}>
        {offline && (
          <View style={styles.offlineContainer}>
            <Ionicons name="cloud-offline" size={24} color="#E74C3C" />
            <Text style={styles.offlineText}>Offline mode - using cached data</Text>
          </View>
        )}

        {currentWeather && <WeatherCard weather={currentWeather} />}

        {!currentWeather && !loading && (
          <View style={styles.emptyContainer}>
            <Ionicons name="partly-sunny" size={80} color="#CCC" />
            <Text style={styles.emptyTitle}>No weather data</Text>
            <Text style={styles.emptyText}>Find a city to get weather information</Text>
            <TouchableOpacity 
              style={styles.searchButton}
              onPress={() => router.push('/search')}
            >
              <Ionicons name="search" size={24} color="#fff" />
              <Text style={styles.searchButtonText}>Find city</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  offlineContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF3CD',
    padding: 12,
    borderRadius: 12,
    marginBottom: 20,
    gap: 8,
  },
  offlineText: {
    color: '#856404',
    fontSize: 14,
    fontWeight: '500',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: '600',
    color: '#999',
    marginTop: 20,
    marginBottom: 10,
  },
  emptyText: {
    fontSize: 16,
    color: '#BBB',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 30,
  },
  searchButton: {
    backgroundColor: '#4A90E2',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 16,
    shadowColor: '#4A90E2',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
    gap: 10,
  },
  searchButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});
