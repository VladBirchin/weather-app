import { useEffect, useState } from 'react';
import { getCurrentWeather, getForecast } from '../services/api';
import { cacheForecast, cacheWeather, getCachedForecast, getCachedWeather } from '../services/storage';
import { useWeatherStore } from '../store/weatherStore';

export const useWeather = (city?: string) => {
  const { currentWeather, forecast, setWeather, setForecast, setOffline } = useWeatherStore();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchWeather = async () => {
      setLoading(true);
      setError(null);
      
      try {
        const [weatherData, forecastData] = await Promise.all([
          getCurrentWeather(city),
          getForecast(city),
        ]);
        
        setWeather(weatherData);
        setForecast(forecastData);
        await cacheWeather(weatherData);
        await cacheForecast(forecastData);
        setOffline(false);
      } catch (err: any) {
        setOffline(true);
        setError(err.message);
        
        const cachedWeather = await getCachedWeather();
        const cachedForecast = await getCachedForecast();
        
        if (cachedWeather) setWeather(cachedWeather);
        if (cachedForecast) setForecast(cachedForecast);
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, [city]);

  return { currentWeather, forecast, loading, error };
}; 