import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Alert,
  ScrollView,
  ActivityIndicator,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import axios from 'axios';
import { CONFIG, validateConfig, WEATHER_CODES } from './config';

export default function App() {
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchWeather = async () => {
    if (!city.trim()) {
      Alert.alert('Error', 'Por favor ingresa el nombre de una ciudad');
      return;
    }

    setLoading(true);
    setError('');
    setWeatherData(null);

    try {
      console.log('Buscando coordenadas para:', city);
      
      // Paso 1: Obtener coordenadas de la ciudad usando geocoding
      const geocodingResponse = await axios.get(CONFIG.GEOCODING_URL, {
        params: {
          name: city,
          count: 1,
          language: CONFIG.DEFAULT_LANGUAGE,
          format: 'json'
        },
      });

      if (!geocodingResponse.data.results || geocodingResponse.data.results.length === 0) {
        setError('Ciudad no encontrada. Verifica el nombre e intenta nuevamente.');
        return;
      }

      const location = geocodingResponse.data.results[0];
      console.log('Coordenadas encontradas:', location);

      // Paso 2: Obtener datos del clima usando las coordenadas
      const weatherResponse = await axios.get(CONFIG.BASE_URL, {
        params: {
          latitude: location.latitude,
          longitude: location.longitude,
          current_weather: true,
          hourly: 'temperature_2m,relative_humidity_2m,surface_pressure,windspeed_10m',
          timezone: 'auto'
        },
      });

      console.log('Datos del clima obtenidos:', weatherResponse.data);

      // Transformar los datos para que coincidan con el formato esperado
      const transformedData = {
        name: location.name,
        country: location.country || location.admin1 || '',
        coord: {
          lat: location.latitude,
          lon: location.longitude
        },
        main: {
          temp: weatherResponse.data.current_weather.temperature,
          feels_like: weatherResponse.data.current_weather.temperature, // Open-Meteo no proporciona feels_like directamente
          humidity: weatherResponse.data.hourly.relative_humidity_2m[0] || 0,
          pressure: weatherResponse.data.hourly.surface_pressure[0] || 1013
        },
        weather: [{
          main: WEATHER_CODES[weatherResponse.data.current_weather.weathercode]?.description || 'Desconocido',
          description: WEATHER_CODES[weatherResponse.data.current_weather.weathercode]?.description || 'Condición desconocida',
          icon: WEATHER_CODES[weatherResponse.data.current_weather.weathercode]?.icon || '🌤️'
        }],
        wind: {
          speed: weatherResponse.data.current_weather.windspeed,
          deg: weatherResponse.data.current_weather.winddirection
        },
        visibility: 10000, // Valor por defecto
        dt: new Date(weatherResponse.data.current_weather.time).getTime() / 1000,
        timezone: weatherResponse.data.timezone_abbreviation || 'UTC'
      };

      setWeatherData(transformedData);
    } catch (err) {
      console.error('Error fetching weather:', err);
      if (err.response?.status === 404) {
        setError('Ciudad no encontrada. Verifica el nombre e intenta nuevamente.');
      } else if (err.response?.status === 429) {
        setError('Límite de consultas excedido. Intenta nuevamente en unos minutos.');
      } else {
        setError('Error al obtener el clima. Verifica tu conexión a internet.');
      }
    } finally {
      setLoading(false);
    }
  };

  const getWeatherIcon = (weatherData) => {
    // Ahora el icono viene directamente en los datos del clima
    return weatherData.weather[0]?.icon || '🌤️';
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f0f8ff" />
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.header}>
          <Text style={styles.title}>Visor de Clima por Ciudad</Text>
          <Text style={styles.subtitle}>Consulta el clima actual de cualquier ciudad</Text>
        </View>

        <View style={styles.searchContainer}>
          <TextInput
            style={styles.input}
            placeholder="Ingresa el nombre de la ciudad..."
            value={city}
            onChangeText={setCity}
            onSubmitEditing={fetchWeather}
            returnKeyType="search"
          />
          <TouchableOpacity
            style={[styles.button, loading && styles.buttonDisabled]}
            onPress={fetchWeather}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" size="small" />
            ) : (
              <Text style={styles.buttonText}>Buscar</Text>
            )}
          </TouchableOpacity>
        </View>

        {error ? (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        ) : null}

        {weatherData && (
          <View style={styles.weatherContainer}>
            <Text style={styles.cityName}>{weatherData.name}, {weatherData.country}</Text>
            
            <View style={styles.mainWeather}>
              <Text style={styles.weatherIcon}>
                {getWeatherIcon(weatherData)}
              </Text>
              <Text style={styles.temperature}>
                {Math.round(weatherData.main.temp)}°C
              </Text>
              <Text style={styles.description}>
                {weatherData.weather[0]?.description}
              </Text>
            </View>

            <View style={styles.detailsContainer}>
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>Sensación térmica</Text>
                <Text style={styles.detailValue}>
                  {Math.round(weatherData.main.feels_like)}°C
                </Text>
              </View>
              
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>Humedad</Text>
                <Text style={styles.detailValue}>
                  {weatherData.main.humidity}%
                </Text>
              </View>
              
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>Presión</Text>
                <Text style={styles.detailValue}>
                  {weatherData.main.pressure} hPa
                </Text>
              </View>
              
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>Viento</Text>
                <Text style={styles.detailValue}>
                  {Math.round(weatherData.wind.speed * 3.6)} km/h
                </Text>
              </View>
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f8ff',
  },
  scrollContainer: {
    flexGrow: 1,
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
    marginTop: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2c3e50',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#7f8c8d',
    textAlign: 'center',
  },
  searchContainer: {
    marginBottom: 20,
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    fontSize: 16,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  button: {
    backgroundColor: '#3498db',
    borderRadius: 12,
    padding: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  buttonDisabled: {
    backgroundColor: '#bdc3c7',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  errorContainer: {
    backgroundColor: '#ff6b6b',
    borderRadius: 12,
    padding: 15,
    marginBottom: 20,
  },
  errorText: {
    color: '#fff',
    fontSize: 14,
    textAlign: 'center',
  },
  weatherContainer: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 25,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 6.27,
    elevation: 8,
  },
  cityName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
    textAlign: 'center',
    marginBottom: 20,
  },
  mainWeather: {
    alignItems: 'center',
    marginBottom: 30,
  },
  weatherIcon: {
    fontSize: 80,
    marginBottom: 10,
  },
  temperature: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#e74c3c',
    marginBottom: 8,
  },
  description: {
    fontSize: 18,
    color: '#7f8c8d',
    textTransform: 'capitalize',
  },
  detailsContainer: {
    borderTopWidth: 1,
    borderTopColor: '#ecf0f1',
    paddingTop: 20,
  },
  detailItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f8f9fa',
  },
  detailLabel: {
    fontSize: 16,
    color: '#7f8c8d',
  },
  detailValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
});
