// Configuración de la aplicación
export const CONFIG = {
  // Open-Meteo API (gratuita, sin necesidad de API key)
  // Documentación: https://open-meteo.com/
  BASE_URL: 'https://api.open-meteo.com/v1/forecast',
  GEOCODING_URL: 'https://geocoding-api.open-meteo.com/v1/search',
  
  // Configuración por defecto
  DEFAULT_UNITS: 'metric', // siempre métrico en Open-Meteo
  DEFAULT_LANGUAGE: 'es',   // es, en, fr, etc.
  
  // Parámetros por defecto para Open-Meteo
  DEFAULT_PARAMS: {
    current_weather: true,
    daily: 'temperature_2m_max,temperature_2m_min,weathercode',
    hourly: 'temperature_2m,relative_humidity_2m,windspeed_10m,winddirection_10m',
    timezone: 'auto'
  },
  
  // Límites de la API gratuita (muy generosos)
  MAX_REQUESTS_PER_DAY: 10000, // Sin límite estricto documentado
};

// Función para validar la configuración (siempre válida para Open-Meteo)
export const validateConfig = () => {
  return true; // Open-Meteo no requiere API key
};

// Mapeo de códigos de clima de Open-Meteo a descripciones en español
export const WEATHER_CODES = {
  0: { description: 'Cielo despejado', icon: '☀️' },
  1: { description: 'Mayormente despejado', icon: '🌤️' },
  2: { description: 'Parcialmente nublado', icon: '⛅' },
  3: { description: 'Nublado', icon: '☁️' },
  45: { description: 'Niebla', icon: '🌫️' },
  48: { description: 'Niebla con escarcha', icon: '🌫️' },
  51: { description: 'Llovizna ligera', icon: '🌦️' },
  53: { description: 'Llovizna moderada', icon: '🌦️' },
  55: { description: 'Llovizna intensa', icon: '🌦️' },
  56: { description: 'Llovizna helada ligera', icon: '🌦️' },
  57: { description: 'Llovizna helada intensa', icon: '🌦️' },
  61: { description: 'Lluvia ligera', icon: '🌧️' },
  63: { description: 'Lluvia moderada', icon: '🌧️' },
  65: { description: 'Lluvia intensa', icon: '🌧️' },
  66: { description: 'Lluvia helada ligera', icon: '🌧️' },
  67: { description: 'Lluvia helada intensa', icon: '🌧️' },
  71: { description: 'Nevada ligera', icon: '🌨️' },
  73: { description: 'Nevada moderada', icon: '🌨️' },
  75: { description: 'Nevada intensa', icon: '❄️' },
  77: { description: 'Granizo', icon: '🌨️' },
  80: { description: 'Chubascos ligeros', icon: '🌦️' },
  81: { description: 'Chubascos moderados', icon: '🌧️' },
  82: { description: 'Chubascos intensos', icon: '⛈️' },
  85: { description: 'Chubascos de nieve ligeros', icon: '🌨️' },
  86: { description: 'Chubascos de nieve intensos', icon: '❄️' },
  95: { description: 'Tormenta eléctrica', icon: '⛈️' },
  96: { description: 'Tormenta con granizo ligero', icon: '⛈️' },
  99: { description: 'Tormenta con granizo intenso', icon: '⛈️' },
};
