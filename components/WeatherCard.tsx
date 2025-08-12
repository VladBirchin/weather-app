import { Inter_400Regular, useFonts } from '@expo-google-fonts/inter';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    Dimensions,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import Animated, {
    Easing,
    Extrapolate,
    interpolate,
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withTiming,
} from 'react-native-reanimated';

interface WeatherCardProps {
  weather: any;
}

const { width } = Dimensions.get('window');

export default function WeatherCard({ weather }: WeatherCardProps) {
  const [fontsLoaded] = useFonts({ Inter_400Regular });
  const router = useRouter();
  const [liked, setLiked] = useState(false);

  const sunRotation = useSharedValue(0);
  const cloudTranslateX = useSharedValue(0);
  const rainDropY = useSharedValue(0);
  const rainDropOpacity = useSharedValue(1);

  useEffect(() => {
    const loadLikeState = async () => {
      try {
        const savedList = await AsyncStorage.getItem('likedCities');
        if (savedList) {
          const likedCities = JSON.parse(savedList);
          if (likedCities.includes(weather.name)) setLiked(true);
        }
      } catch (err) {
        console.error('Error loading like state:', err);
      }
    };
    loadLikeState();

    const mainWeather = weather.weather[0].main.toLowerCase();
    if (mainWeather.includes('clear')) {
      sunRotation.value = withRepeat(
        withTiming(360, { duration: 12000, easing: Easing.linear }),
        -1,
        false,
      );
    } else if (mainWeather.includes('cloud')) {
      cloudTranslateX.value = withRepeat(
        withTiming(15, { duration: 4000, easing: Easing.inOut(Easing.ease) }),
        -1,
        true,
      );
    } else if (mainWeather.includes('rain')) {
      rainDropY.value = withRepeat(
        withTiming(15, { duration: 700, easing: Easing.linear }),
        -1,
        false,
      );
      rainDropOpacity.value = withRepeat(
        withTiming(0.3, { duration: 700, easing: Easing.linear }),
        -1,
        true,
      );
      cloudTranslateX.value = withRepeat(
        withTiming(10, { duration: 4000, easing: Easing.inOut(Easing.ease) }),
        -1,
        true,
      );
    }
  }, [weather.weather, weather.name]);

  const sunAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${sunRotation.value}deg` }],
  }));

  const cloudAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: cloudTranslateX.value }],
  }));

  const rainDropAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: rainDropY.value }],
    opacity: rainDropOpacity.value,
  }));

  const toggleLike = async () => {
    try {
      const savedList = await AsyncStorage.getItem('likedCities');
      let likedCities = savedList ? JSON.parse(savedList) : [];

      if (liked) {
        likedCities = likedCities.filter((city: string) => city !== weather.name);
      } else {
        likedCities.push(weather.name);
      }

      await AsyncStorage.setItem('likedCities', JSON.stringify(likedCities));
      setLiked(!liked);

      const historyRaw = await AsyncStorage.getItem('searchHistory');
      let history: string[] = historyRaw ? JSON.parse(historyRaw) : [];

      history = history.filter(city => city !== weather.name);
      history.unshift(weather.name);
      if (history.length > 5) history = history.slice(0, 5);

      await AsyncStorage.setItem('searchHistory', JSON.stringify(history));
    } catch (err) {
      console.error('Error saving like or history state:', err);
    }
  };

  if (!fontsLoaded) return null;

  const renderSun = () => (
    <Animated.View style={[styles.sun, sunAnimatedStyle]}>
      <View style={styles.sunCore} />
      {[...Array(8)].map((_, i) => {
        const angle = i * 45;
        return (
          <View
            key={i}
            style={[
              styles.sunRay,
              {
                transform: [
                  { rotate: `${angle}deg` },
                  { translateY: -28 },
                ],
              },
            ]}
          />
        );
      })}
    </Animated.View>
  );

  const renderCloud = () => (
    <Animated.View style={[styles.cloud, cloudAnimatedStyle]}>
      <View style={[styles.cloudPart, { left: 0, top: 20, width: 60, height: 60, borderRadius: 30 }]} />
      <View style={[styles.cloudPart, { left: 40, top: 5, width: 80, height: 80, borderRadius: 40 }]} />
      <View style={[styles.cloudPart, { left: 90, top: 25, width: 50, height: 50, borderRadius: 25 }]} />
    </Animated.View>
  );

  const renderRain = () => (
    <View style={styles.rainContainer}>
      {[...Array(5)].map((_, i) => (
        <Animated.View
          key={i}
          style={[
            styles.raindrop,
            rainDropAnimatedStyle,
            { left: i * 20 + 10, top: i % 2 === 0 ? 0 : 15 },
            { opacity: interpolate(rainDropOpacity.value, [0.3, 1], [0.3, 1], Extrapolate.CLAMP) },
          ]}
        />
      ))}
    </View>
  );

  return (
    <View style={styles.card}>
      <TouchableOpacity style={styles.likeButton} onPress={toggleLike} activeOpacity={0.7}>
        <Ionicons 
          name={liked ? 'heart' : 'heart-outline'} 
          size={28} 
          color={liked ? '#E74C3C' : '#999'} 
        />
      </TouchableOpacity>

      <Text style={styles.city}>{weather.name}</Text>

      <View style={styles.weatherAnimation}>
        {weather.weather[0].main.toLowerCase().includes('clear') && renderSun()}
        {weather.weather[0].main.toLowerCase().includes('cloud') && renderCloud()}
        {weather.weather[0].main.toLowerCase().includes('rain') && (
          <>
            {renderCloud()}
            {renderRain()}
          </>
        )}
        {!['clear', 'cloud', 'rain'].some(type =>
          weather.weather[0].main.toLowerCase().includes(type)
        ) && (
          <Animated.Image
            source={{ uri: `http://openweathermap.org/img/wn/${weather.weather[0].icon}.png` }}
            style={styles.icon}
          />
        )}
      </View>

      <Text style={styles.temp}>{Math.round(weather.main.temp)}°C</Text>
      <Text style={styles.description}>{weather.weather[0].description}</Text>
      
      <View style={styles.detailsContainer}>
        <View style={styles.detailItem}>
          <Ionicons name="water" size={20} color="#4A90E2" />
          <Text style={styles.details}>{weather.main.humidity}%</Text>
        </View>
        <View style={styles.detailItem}>
          <Ionicons name="airplane" size={20} color="#4A90E2" />
          <Text style={styles.details}>{weather.wind.speed} m/s</Text>
        </View>
      </View>

      <TouchableOpacity
        style={styles.detailsButton}
        onPress={() => router.push(`/details/${weather.name}`)}
        activeOpacity={0.8}
      >
        <Text style={styles.buttonText}>Weather Details</Text>
        <Ionicons name="arrow-forward" size={20} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 24,
    marginVertical: 15,
    marginHorizontal: 20,
    padding: 25,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 10,
    position: 'relative',
  },
  likeButton: {
    position: 'absolute',
    top: 20,
    right: 20,
    zIndex: 10,
    padding: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
  },
  city: {
    fontSize: 30,
    fontFamily: 'Inter_400Regular',
    color: '#222',
    marginBottom: 12,
    fontWeight: '600',
  },
  temp: {
    fontSize: 56,
    fontFamily: 'Inter_400Regular',
    color: '#4A90E2',
    marginTop: 20,
    fontWeight: '700',
  },
  description: {
    fontSize: 22,
    fontFamily: 'Inter_400Regular',
    textTransform: 'capitalize',
    color: '#555',
    marginTop: 6,
    marginBottom: 20,
    fontWeight: '500',
  },
  detailsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginBottom: 25,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  details: {
    fontSize: 16,
    fontFamily: 'Inter_400Regular',
    color: '#777',
    fontWeight: '500',
  },
  icon: {
    width: 70,
    height: 70,
    marginVertical: 10,
  },
  weatherAnimation: {
    width: 140,
    height: 140,
    marginVertical: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sun: {
    position: 'relative',
    width: 90,
    height: 90,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sunCore: {
    width: 50,
    height: 50,
    backgroundColor: '#FFD93B',
    borderRadius: 25,
    position: 'absolute',
    zIndex: 2,
  },
  sunRay: {
    position: 'absolute',
    width: 6,
    height: 30,
    backgroundColor: '#FFD93B',
    borderRadius: 3,
    top: 30,
    left: 42,
  },
  cloud: {
    position: 'relative',
    width: 140,
    height: 90,
    backgroundColor: '#C9D6DF',
    borderRadius: 45,
    shadowColor: '#9DA9B9',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
  },
  cloudPart: {
    position: 'absolute',
    backgroundColor: '#E5EBF0',
  },
  rainContainer: {
    position: 'absolute',
    width: 140,
    height: 90,
    top: 75,
    left: 0,
    flexDirection: 'row',
  },
  raindrop: {
    position: 'absolute',
    width: 6,
    height: 20,
    backgroundColor: '#4A90E2',
    borderRadius: 3,
    opacity: 0.9,
  },
  detailsButton: {
    backgroundColor: '#4A90E2',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 16,
    width: '100%',
    shadowColor: '#4A90E2',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
    gap: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    fontFamily: 'Inter_400Regular',
  },
});
