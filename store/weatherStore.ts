import { create } from 'zustand';

interface WeatherState {
  currentWeather: any | null;
  forecast: any | null;
  offline: boolean;
  setWeather: (weather: any) => void;
  setForecast: (forecast: any) => void;
  setOffline: (offline: boolean) => void;
  clearWeather: () => void;
}

export const useWeatherStore = create<WeatherState>((set) => ({
  currentWeather: null,
  forecast: null,
  offline: false,
  setWeather: (weather) => set({ currentWeather: weather }),
  setForecast: (forecast) => set({ forecast }),
  setOffline: (offline) => set({ offline }),
  clearWeather: () => set({ currentWeather: null, forecast: null }),
}));