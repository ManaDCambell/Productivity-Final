import React from "react";

function WeatherWidget({ weather }) {
  if (!weather || !weather.main) {
    return <p>Loading weather...</p>;
  }

  return (
    <div>
      <h3>Weather in {weather.name}</h3>
      <p>{weather.weather?.[0]?.description}</p>
      <p>Temperature: {weather.main.temp} °F</p>
    </div>
  );
}

export default WeatherWidget;