import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import CustomHeader from '../../components/CustomHeader';
import ErrorMessage from '../../components/ErrorMessage';
import ForecastCard from '../../components/ForecastCard';
import LoadingSpinner from '../../components/LoadingSpinner';
import WeatherCard from '../../components/WeatherCard';
import { useWeather } from '../../hooks/useWeather';

export default function DetailsScreen() {
  const { city } = useLocalSearchParams();
  const decodedCity = decodeURIComponent(city as string);
  const { currentWeather, forecast, loading, error } = useWeather(decodedCity);

  if (loading) return <LoadingSpinner message="Loading weather data..." />;
  if (error) return <ErrorMessage message={error} />;

  const dailyForecast = forecast
    ? Object.values(
        forecast.list.reduce((acc, item) => {
          const date = new Date(item.dt * 1000).toLocaleDateString();
          if (!acc[date]) {
            acc[date] = { temps: [], descriptions: [] };
          }
          acc[date].temps.push(item.main.temp);
          acc[date].descriptions.push(item.weather[0].description);
          return acc;
        }, {} as Record<string, { temps: number[]; descriptions: string[] }>)
      ).map((day, index) => {
        const avgTemp = day.temps.reduce((a, b) => a + b, 0) / day.temps.length;
        const commonDesc = day.descriptions.sort(
          (a, b) =>
            day.descriptions.filter((v) => v === a).length -
            day.descriptions.filter((v) => v === b).length
        )[0];
        return {
          date: Object.keys(
            forecast.list.reduce((acc, item) => {
              acc[new Date(item.dt * 1000).toLocaleDateString()] = true;
              return acc;
            }, {} as Record<string, boolean>)
          )[index],
          avgTemp: Math.round(avgTemp),
          description: commonDesc,
        };
      })
    : [];

  const hourlyForecast = forecast
    ? forecast.list.slice(0, 8).map((item) => ({
        time: new Date(item.dt * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        temp: Math.round(item.main.temp),
        description: item.weather[0].description,
      }))
    : [];

  return (
    <View style={styles.container}>
      <CustomHeader showBack={true} />
      
      <ScrollView style={styles.scrollView} contentContainerStyle={{ paddingBottom: 30 }}>
        {currentWeather && <WeatherCard weather={currentWeather} />}

        {dailyForecast.length > 0 && (
          <View style={styles.forecastSection}>
            <View style={styles.sectionHeader}>
              <Ionicons name="calendar" size={24} color="#4A90E2" />
              <Text style={styles.forecastTitle}>5-Day Forecast</Text>
            </View>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.forecastScroll}
            >
              {dailyForecast.slice(0, 5).map((day, index) => (
                <ForecastCard
                  key={index}
                  time={day.date}
                  temperature={day.avgTemp}
                  description={day.description}
                  isActive={index === 0}
                />
              ))}
            </ScrollView>
          </View>
        )}

        {hourlyForecast.length > 0 && (
          <View style={styles.forecastSection}>
            <View style={styles.sectionHeader}>
              <Ionicons name="time" size={24} color="#4A90E2" />
              <Text style={styles.forecastTitle}>24-Hour Forecast</Text>
            </View>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.forecastScroll}
            >
              {hourlyForecast.map((hour, index) => (
                <ForecastCard
                  key={index}
                  time={hour.time}
                  temperature={hour.temp}
                  description={hour.description}
                  isActive={index === 0}
                />
              ))}
            </ScrollView>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  scrollView: {
    flex: 1,
  },
  forecastSection: {
    marginTop: 20,
    paddingHorizontal: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 10,
  },
  forecastTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#222',
  },
  forecastScroll: {
    paddingRight: 20,
  },
});
