import React, { useEffect, useState } from "react";
import "./Forecast.css";
import clear_icon from "../assets/clear.png";
import humidity_icon from "../assets/humidity.png";
import wind_icon from "../assets/wind.png";
import cloud_icon from "../assets/cloud.png";
import drizzle_icon from "../assets/drizzle.png";
import rain_icon from "../assets/rain.png";
import snow_icon from "../assets/snow.png";

const Forecast = ({ city }) => {
  const [forecastData, setForecastData] = useState([]);

  const allIcons = {
    "01d": clear_icon,"01n": clear_icon,"02d": cloud_icon,
    "02n": cloud_icon,"03d": cloud_icon,"03n": cloud_icon,"04d": drizzle_icon,"04n": drizzle_icon,"09d": rain_icon,"09n": rain_icon,"10d": rain_icon,"10n": rain_icon,
    "11d": drizzle_icon,"11n": drizzle_icon,"13d": snow_icon,"13n": snow_icon,
    "50d": cloud_icon,"50n": cloud_icon,
  };

  const fetchForecast = async () => {
    try {
      const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${import.meta.env.VITE_APP_ID}`;
      const response = await fetch(url);
      const data = await response.json();

      if (!response.ok) {
        console.error("Error fetching forecast data:", data.message);
        return;
      }

      // Extract 5-day forecast (one entry per day)
      const filteredData = data.list.filter((_, index) => index % 8 === 0);
      setForecastData(filteredData);
    } catch (error) {
      console.error("Error fetching forecast data:", error);
    }
  };

  useEffect(() => {
    fetchForecast();
  }, [city]); // Fetch forecast whenever city changes

  return (
    <div className="forecast-container">
      {forecastData.map((item, index) => (
        <div className="forecast-box" key={index}>
          <p>{new Date(item.dt * 1000).toLocaleDateString()}</p>
          <img
            src={allIcons[item.weather[0]?.icon] || clear_icon}
            alt="Weather Icon"
            className="forecast-icon"
          />
          <p>Min:{Math.round(item.main.temp_min)}°C</p>
          <p>Max:{Math.round(item.main.temp_max)}°C</p>
          <p>{item.weather[0]?.description}</p>
        </div>
      ))}
    </div>
  );
};

export default Forecast;
