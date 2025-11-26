const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const WEATHER_URL = 'https://api.open-meteo.com/v1/forecast';

export const fetchWeatherByCity = async (cityName) => {
  try {
    // Step 1: Get city coordinates
    const geoResponse = await fetch(`${GEOCODING_URL}?name=${cityName}&count=1`);
    const geoData = await geoResponse.json();

    if (!geoData.results || geoData.results.length === 0) {
      throw new Error('City not found');
    }

    const { latitude, longitude, name, country_code } = geoData.results[0];

    // Step 2: Get comprehensive weather data
    const params = new URLSearchParams({
      latitude,
      longitude,
      current: 'temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m,wind_direction_10m',
      daily: 'sunrise,sunset,uv_index_max',
      hourly: 'temperature_2m,weather_code',
      timezone: 'auto',
      forecast_days: 1
    });

    const weatherResponse = await fetch(`${WEATHER_URL}?${params.toString()}`);
    const weatherData = await weatherResponse.json();

    const current = weatherData.current;
    const daily = weatherData.daily;
    const hourly = weatherData.hourly;

    // Process hourly data for next 3 hours
    const currentHourIndex = new Date().getHours();
    const nextHours = [];
    for (let i = 1; i <= 3; i++) {
      const idx = (currentHourIndex + i) % 24;
      nextHours.push({
        time: hourly.time[idx],
        temp: hourly.temperature_2m[idx],
        code: hourly.weather_code[idx]
      });
    }

    return {
      city: name,
      country: country_code,
      temperature: current.temperature_2m,
      feelsLike: current.apparent_temperature,
      humidity: current.relative_humidity_2m,
      windSpeed: current.wind_speed_10m,
      windDir: current.wind_direction_10m,
      uvIndex: daily.uv_index_max[0],
      sunrise: daily.sunrise[0],
      sunset: daily.sunset[0],
      weatherCode: current.weather_code,
      isDay: current.is_day,
      forecast: nextHours
    };

  } catch (error) {
    console.error('Weather fetch error:', error);
    throw error;
  }
};
