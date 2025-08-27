const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY;

export const getWeatherIconUrl = (iconCode) => `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

export const formatDate = (timestamp) => {
  const date = new Date(timestamp * 1000);
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
};

export const getAirQualityDescription = (index) => {
  switch (index) {
    case 1: return 'Good';
    case 2: return 'Fair';
    case 3: return 'Moderate';
    case 4: return 'Poor';
    case 5: return 'Very Poor';
    default: return 'Unknown';
  }
};

export const getWeatherData = async ({ latitude, longitude, city }) => {
  const url = city
    ? `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    : `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${apiKey}&units=metric`;
  
  const response = await fetch(url);
  if (!response.ok) throw new Error('Weather data not found.');
  return await response.json();
};

export const getAirPollutionData = async ({ lat, lon }) => {
  const url = `https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${apiKey}`;
  const response = await fetch(url);
  if (!response.ok) throw new Error('Air pollution data not found.');
  return await response.json();
};

export const getForecastData = async ({ lat, lon }) => {
  const url = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;
  const response = await fetch(url);
  if (!response.ok) throw new Error('Forecast data not found.');
  return await response.json();
};

export const getCitySuggestions = async (query) => {
  const url = `https://api.openweathermap.org/geo/1.0/direct?q=${query}&limit=5&appid=${apiKey}`;
  const response = await fetch(url);
  if (!response.ok) return [];
  const data = await response.json();
  return data.map((item) => `${item.name}, ${item.state ? item.state + ', ' : ''}${item.country}`);
};