import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';

export const useHistory = () => {
  const [history, setHistory] = useState<string[]>([]);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    try {
      const historyRaw = await AsyncStorage.getItem('searchHistory');
      if (historyRaw) {
        setHistory(JSON.parse(historyRaw));
      }
    } catch (error) {
      console.error('Error loading history:', error);
    }
  };

  const addToHistory = async (city: string) => {
    try {
      let newHistory = history.filter(item => item !== city);
      newHistory.unshift(city);
      
      if (newHistory.length > 10) {
        newHistory = newHistory.slice(0, 10);
      }
      
      await AsyncStorage.setItem('searchHistory', JSON.stringify(newHistory));
      setHistory(newHistory);
    } catch (error) {
      console.error('Error adding to history:', error);
    }
  };

  const clearHistory = async () => {
    try {
      await AsyncStorage.removeItem('searchHistory');
      setHistory([]);
    } catch (error) {
      console.error('Error clearing history:', error);
    }
  };

  return { history, addToHistory, clearHistory, loadHistory };
}; 