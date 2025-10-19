  import React, { useState } from "react";
  import Weather from "./components/Weather";
  import Forecast from "./components/Forecast";
  import SensorData from "./components/SensorData";
  import "../src/App.css";
  import 'bootstrap/dist/css/bootstrap.min.css';

  const App = () => {
    const [city, setCity] = useState("Hyderabad"); // Default city

    const handleCityChange = (newCity) => {
      setCity(newCity); // Update the city when it changes
    };

    return (
      <div className="app">
        <h1 className="title">Weather App</h1>
        <div className="data w-50">
          <SensorData/>
          <Weather onCityChange={handleCityChange} />
        </div>        
        <Forecast city={city} />
      </div>
    );
  };



  export default App;
