import axios from 'axios';
import { BASE_URL, OPENWEATHER_API_KEY } from '../utils/constants';

export const getCurrentWeather = async (city?: string) => {
  try {
    let url = `${BASE_URL}/weather?appid=${OPENWEATHER_API_KEY}&units=metric`;
    
    if (city) {
      url += `&q=${encodeURIComponent(city)}`;
    } else {
      url += '&lat=50.4501&lon=30.5234';
    }

    const response = await axios.get(url);
    return response.data;
  } catch (error: any) {
    if (error.response?.status === 404) {
      throw new Error('City not found. Check the city name.');
    } else if (error.response?.status === 401) {
      throw new Error('API authentication error. Check the key.');
    } else if (error.response?.status === 429) {
      throw new Error('Request limit exceeded. Try again later.');
    } else {
      throw new Error('Error getting weather data. Try again.');
    }
  }
};

export const getForecast = async (city?: string) => {
  try {
    let url = `${BASE_URL}/forecast?appid=${OPENWEATHER_API_KEY}&units=metric`;
    
    if (city) {
      url += `&q=${encodeURIComponent(city)}`;
    } else {
      url += '&lat=50.4501&lon=30.5234';
    }

    const response = await axios.get(url);
    return response.data;
  } catch (error: any) {
    if (error.response?.status === 404) {
      throw new Error('City not found. Check the city name.');
    } else if (error.response?.status === 401) {
      throw new Error('API authentication error. Check the key.');
    } else if (error.response?.status === 429) {
      throw new Error('Request limit exceeded. Try again later.');
    } else {
      throw new Error('Error getting weather forecast. Try again.');
    }
  }
};