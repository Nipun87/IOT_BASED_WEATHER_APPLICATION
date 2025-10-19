import React, { useState, useEffect } from "react";
import addNotification from "react-push-notification";

const SensorData = () => {
  let [sensorData, setSensorData] = useState({});

  useEffect(() => {
    const fetchData = async () => {
      try {
        await fetch("https://the-weather-display-default-rtdb.firebaseio.com/sensorData.json")
          .then((response) => response.json())
          .then((data) => {
            let temp = Object.values(data).pop()?.fields;
            setSensorData(temp);
          });
      } catch (error) {
        console.error("Error fetching sensor data:", error);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 4000);
    return () => clearInterval(interval); // Cleanup on unmount
  }, []);

  // Function to trigger push notification
  const triggerNotification = () => {
    addNotification({
      title: "Weather Alert 🌧️",
      message: "It's raining! Stay safe and carry an umbrella! ☔",
      theme: "dark",
      native: true, // Uses the browser's native notification
      sound: "https://www.soundjay.com/button/beep-07.wav", // Custom notification sound
    });
  };

  // Watch for changes in rain factor and trigger notification
  useEffect(() => {
    if (sensorData?.Rain_Factor?.booleanValue) {
      triggerNotification(); // Call notification function when it starts raining
    }
  }, [sensorData?.Rain_Factor?.booleanValue]);

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h2>Live Weather Data</h2>
      {sensorData ? (
        <div style={{ background: "#fff", padding: "15px", borderRadius: "10px" }}>
          <p style={{ color: "black", fontWeight: "bold" }}>
            Temperature: {sensorData.Temperature?.integerValue ?? "Loading..."}°C
          </p>
          <p style={{ color: "black", fontWeight: "bold" }}>
            Humidity: {sensorData.Humidity?.integerValue ?? "Loading..."}%
          </p>
          <p style={{ color: "black", fontWeight: "bold" }}>
            Light Intensity: {sensorData.Light_Intensity?.integerValue ?? "Loading..."}
          </p>
          <p style={{ color: "black", fontWeight: "bold" }}>
            Rain Factor:{" "}
            {sensorData.Rain_Factor?.booleanValue === undefined
              ? "Loading..."
              : sensorData.Rain_Factor.booleanValue
              ? "Raining ☔"
              : "Not Raining 🌤️"}
          </p>
        </div>
      ) : (
        <p>Loading data...</p>
      )}
    </div>
  );
};

export default SensorData;
