import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
    KeyboardAvoidingView,
    Platform,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import CustomHeader from '../components/CustomHeader';
import ErrorMessage from '../components/ErrorMessage';
import LoadingSpinner from '../components/LoadingSpinner';
import { useHistory } from '../hooks/useHistory';
import { getCurrentWeather } from '../services/api';
import { cacheWeather } from '../services/storage';
import { useWeatherStore } from '../store/weatherStore';

export default function SearchScreen() {
  const [city, setCity] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { setWeather } = useWeatherStore();
  const { addToHistory } = useHistory();
  const router = useRouter();

  const handleSearch = async () => {
    if (!city.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const weatherData = await getCurrentWeather(city);
      setWeather(weatherData);
      await cacheWeather(weatherData);
      await addToHistory(city);
      router.push(`/details/${encodeURIComponent(city)}`);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <CustomHeader showBack={true} />
      
      <KeyboardAvoidingView
        behavior={Platform.select({ ios: 'padding', android: undefined })}
        style={styles.keyboardView}
      >
        <View style={styles.content}>
          <View style={styles.iconContainer}>
            <Ionicons name="search" size={80} color="#4A90E2" />
          </View>
          
          <Text style={styles.title}>Find weather in your city</Text>
          <Text style={styles.subtitle}>Enter a city name to get current weather information</Text>
          
          <View style={styles.inputContainer}>
            <Ionicons name="location" size={24} color="#4A90E2" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Enter city name..."
              placeholderTextColor="#999"
              value={city}
              onChangeText={setCity}
              editable={!loading}
              returnKeyType="search"
              onSubmitEditing={handleSearch}
              autoCapitalize="words"
            />
          </View>
          
          <TouchableOpacity
            style={[styles.button, loading && styles.buttonDisabled]}
            onPress={handleSearch}
            disabled={loading}
            activeOpacity={0.8}
          >
            {loading ? (
              <LoadingSpinner message="Searching..." size="small" />
            ) : (
              <>
                <Ionicons name="search" size={24} color="#fff" />
                <Text style={styles.buttonText}>Find weather</Text>
              </>
            )}
          </TouchableOpacity>

          {error && <ErrorMessage message={error} />}
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  keyboardView: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 30,
    paddingBottom: 50,
  },
  iconContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 12,
    color: '#222',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 40,
    lineHeight: 22,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 16,
    paddingHorizontal: 20,
    paddingVertical: 16,
    marginBottom: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  inputIcon: {
    marginRight: 15,
  },
  input: {
    flex: 1,
    fontSize: 18,
    color: '#222',
    fontWeight: '500',
  },
  button: {
    backgroundColor: '#4A90E2',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
    paddingVertical: 18,
    paddingHorizontal: 30,
    shadowColor: '#4A90E2',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
    gap: 12,
  },
  buttonDisabled: {
    backgroundColor: '#B2DFDB',
    shadowOpacity: 0.1,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});
