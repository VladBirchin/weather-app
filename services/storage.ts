import AsyncStorage from '@react-native-async-storage/async-storage';

const WEATHER_CACHE_KEY = 'weatherCache';
const FORECAST_CACHE_KEY = 'forecastCache';
const CACHE_EXPIRY = 30 * 60 * 1000;

export const cacheWeather = async (weatherData: any) => {
  try {
    const cacheData = {
      data: weatherData,
      timestamp: Date.now(),
    };
    await AsyncStorage.setItem(WEATHER_CACHE_KEY, JSON.stringify(cacheData));
  } catch (error) {
    console.error('Error caching weather data:', error);
  }
};

export const getCachedWeather = async () => {
  try {
    const cached = await AsyncStorage.getItem(WEATHER_CACHE_KEY);
    if (cached) {
      const { data, timestamp } = JSON.parse(cached);
      if (Date.now() - timestamp < CACHE_EXPIRY) {
        return data;
      }
    }
    return null;
  } catch (error) {
    console.error('Error getting cached weather data:', error);
    return null;
  }
};

export const cacheForecast = async (forecastData: any) => {
  try {
    const cacheData = {
      data: forecastData,
      timestamp: Date.now(),
    };
    await AsyncStorage.setItem(FORECAST_CACHE_KEY, JSON.stringify(cacheData));
  } catch (error) {
    console.error('Error caching forecast data:', error);
  }
};

export const getCachedForecast = async () => {
  try {
    const cached = await AsyncStorage.getItem(FORECAST_CACHE_KEY);
    if (cached) {
      const { data, timestamp } = JSON.parse(cached);
      if (Date.now() - timestamp < CACHE_EXPIRY) {
        return data;
      }
    }
    return null;
  } catch (error) {
    console.error('Error getting cached forecast data:', error);
    return null;
  }
};

export const clearCache = async () => {
  try {
    await AsyncStorage.multiRemove([WEATHER_CACHE_KEY, FORECAST_CACHE_KEY]);
  } catch (error) {
    console.error('Error clearing cache:', error);
  }
};
