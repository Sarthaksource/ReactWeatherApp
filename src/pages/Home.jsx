import React, { useState, useEffect, useCallback } from 'react';
import {
  getWeatherData,
  getAirPollutionData,
  getForecastData,
  getCitySuggestions,
  getWeatherIconUrl,
  formatDate,
  getAirQualityDescription,
} from '../api/weatherService';
import { useRecentSearches } from '../hooks/useRecentSearches';
import Navbar from '../components/Navbar';

const Home = () => {
  const [city, setCity] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [weatherData, setWeatherData] = useState(null);
  const [airPollution, setAirPollution] = useState(null);
  const [forecast, setForecast] = useState([]);
  const { addSearch } = useRecentSearches();

  const fetchAllData = useCallback(async (params) => {
    try {
      const weather = await getWeatherData(params);
      setWeatherData(weather);

      if (params.city) {
        addSearch(params.city);
      }

      const { lat, lon } = weather.coord;
      const airPollutionData = await getAirPollutionData({ lat, lon });
      setAirPollution(airPollutionData.list[0]);

      const forecastData = await getForecastData({ lat, lon });
      const dailyForecast = forecastData.list.filter((item, index) => index % 8 === 0);
      setForecast(dailyForecast);
    } catch (error) {
      console.error("Error fetching data:", error);
      setWeatherData(null);
    }
  }, [addSearch]);
  
  useEffect(() => {
    const getLocation = () => {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            fetchAllData({ latitude: position.coords.latitude, longitude: position.coords.longitude });
          },
          () => {
            fetchAllData({ city: 'Delhi' });
          }
        );
      } else {
        fetchAllData({ city: 'Delhi' });
      }
    };
    getLocation();
  }, [fetchAllData]);

  const handleSearch = () => {
    if (city.trim()) {
      fetchAllData({ city: city.trim() });
      setSuggestions([]);
      setCity('');
    }
  };

  const handleInputChange = async (e) => {
    const query = e.target.value;
    setCity(query);
    if (query.length > 2) {
      const citySuggestions = await getCitySuggestions(query);
      setSuggestions(citySuggestions);
    } else {
      setSuggestions([]);
    }
  };

  const handleSuggestionClick = (suggestion) => {
    const cityName = suggestion.split(',')[0];
    setCity(cityName);
    setSuggestions([]);
    fetchAllData({ city: cityName });
  };

  const airQualityDesc = airPollution ? getAirQualityDescription(airPollution.main.aqi) : '';
  const airQualityClass = airQualityDesc.toLowerCase().replace(' ', '-');

  return (
    <>
      <div className="nav">
        <Navbar />
        <div className="search-container">
          <input
            type="text"
            id="city"
            placeholder="Enter city name"
            value={city}
            onChange={handleInputChange}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
          />
          {suggestions.length > 0 && (
            <div className="suggestions" style={{ display: 'block' }}>
              {suggestions.map((s, index) => (
                <div key={index} onClick={() => handleSuggestionClick(s)}>
                  {s}
                </div>
              ))}
            </div>
          )}
          <button id="getWeather" onClick={handleSearch}>Get Weather</button>
        </div>
      </div>

      {weatherData && (
        <>
          <div id="weather-info">
            <img id="weather-icon" src={getWeatherIconUrl(weatherData.weather[0].icon)} alt="Weather icon" className="weather-icon" />
            <h2 id="city-name">{weatherData.name}, {weatherData.sys.country}</h2>
            <h3 id="temperature">{weatherData.main.temp.toFixed(1)}°C</h3>
            <p id="description">{weatherData.weather[0].description.toUpperCase()}</p>
            <p id="humidity">Humidity: {weatherData.main.humidity}%</p>
            <p id="wind-speed">Wind: {weatherData.wind.speed} m/s</p>
          </div>

          {airPollution && (
            <div id="air-quality">
              <p id="air-quality-index">Air Quality Index: {airPollution.main.aqi}</p>
              <div id="air-quality-info">
                <p>PM2.5: {airPollution.components.pm2_5.toFixed(2)}</p>
                <p>NO2: {airPollution.components.no2.toFixed(2)}</p>
                <p>SO2: {airPollution.components.so2.toFixed(2)}</p>
                <p>O3: {airPollution.components.o3.toFixed(2)}</p>
                <p>CO: {airPollution.components.co.toFixed(2)}</p>
              </div>
              <p id="air-quality-description" className={airQualityClass}>
                {airQualityDesc}
              </p>
            </div>
          )}
          
          <h1>7 Days Forecast</h1>
          <div id="forecast-info" className="forecast-container">
            {forecast.map((item) => (
              <div key={item.dt} className="forecast-card">
                <img src={getWeatherIconUrl(item.weather[0].icon)} alt="forecast icon" className="weather-icon" />
                <h4>{formatDate(item.dt)}</h4>
                <p>{item.main.temp.toFixed(1)}°C</p>
              </div>
            ))}
          </div>
        </>
      )}
    </>
  );
};

export default Home;