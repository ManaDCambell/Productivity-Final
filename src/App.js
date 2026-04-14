import React, { useState, useEffect } from "react";
import axios from "axios";
import Clock from "./Clock";
import WeatherWidget from "./WeatherWidget";
import NewsWidget from "./NewsWidget";
import TodoList from "./TodoList";
import DashboardSettings from "./DashboardSettings";
import "./App.css";

function App() {
  const [news, setNews] = useState([]);
  const [weather, setWeather] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [darkMode, setDarkMode] = useState(
    JSON.parse(localStorage.getItem("darkMode")) || false
  );
  const [backgroundURL, setBackgroundURL] = useState("");

  // Get News API
  useEffect(() => {
    const fetchNews = async () => {
      try {
        const response = await axios.get(
          "https://newsapi.org/v2/top-headlines?country=us&apiKey=01c25a797817467c9b47ece9bdc0db20"
        );
        setNews(response.data.articles);
      } catch (error) {
        console.error("Error fetching news:", error);
      }
    };
    fetchNews();
  }, []);

  // Get Geolocation for Weather
  useEffect(() => {
    const fetchWeather = async (lat, lon) => {
      try {
        const response = await axios.get(
          `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=imperial&appid=07f82228930e3220352d2924b21c3d94`
        );
        console.log("Weather Data:", response.data); // DEBUG
        setWeather(response.data);
      } catch (error) {
        console.error("Weather error:", error.response || error.message);
      }
    };

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          fetchWeather(position.coords.latitude, position.coords.longitude);
        },
        () => {
          fetchWeather(42.3314, -83.0458);
        }
      );
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
  }, [darkMode]);

  // Filtered news for search
  const filteredNews = news.filter((item) =>
    item.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div
      className={`app-container ${darkMode ? "dark" : "light"}`}
      style={{
        backgroundImage: backgroundURL ? `url(${backgroundURL})` : "none",
        backgroundSize: "cover",
        minHeight: "100vh",
      }}
    >
      <DashboardSettings
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        setBackgroundURL={setBackgroundURL}
      />

      <div className="widget">
        <Clock />
      </div>

      <div className="widget">
        <WeatherWidget weather={weather} />
      </div>

      <div className="widget">
        <input
          type="text"
          placeholder="Search News..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <NewsWidget news={filteredNews} />
      </div>

      <div className="widget">
        <TodoList />
      </div>
    </div>
  );
}

export default App;