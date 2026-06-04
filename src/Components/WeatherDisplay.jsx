import { useState, useEffect } from 'react';

function WeatherDisplay({ searchTerm }) {
  const [weatherData, setWeatherData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
  if (!searchTerm) return;
   const controller = new AbortController(); // create a new AbortController instance for this fetch

  setError(null);
  setWeatherData(null);

  const apiKey = import.meta.env.VITE_WEATHER_API_KEY;
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${searchTerm}&appid=${apiKey}&units=metric`;


  fetch(url , { signal: controller.signal } ) // pass the signal to fetch so it can listen for abort events
    .then(response => response.json())
    .then(data => {
      if (data.cod !== 200) {
        setError("City not found. Please check the name and try again.");
      } else {
        setWeatherData(data);
      }
    })
    .catch((err) => {
      if (err.name !== 'AbortError') {
        setError("Something went wrong. Please try again.") // handle other types of errors (network issues, etc.)
      }
    })

    return () => {
      controller.abort() // abort the fetch request if the component unmounts or if searchTerm changes before the fetch completes
     }
}, [searchTerm]);

  // Helper function — picks background based on temperature
  function getBackgroundClass(temp) {
    if (temp < 10) return "bg-blue-100";    // cold
    if (temp > 25) return "bg-orange-100";  // hot
    return "bg-gray-100";                   // mild
  }

  if (error) {
    return (
      <section className="text-center py-12 px-4 md:py-20 md:px-8">
        <p className="text-lg md:text-xl text-red-500">{error}</p>
      </section>
    );
  }

  if (!weatherData) {
    return (
      <section className="text-center py-12 px-4 md:py-20 md:px-8">
        <p className="text-lg md:text-xl text-gray-500">
          Search for a city to see the weather 🌤️
        </p>
      </section>
    );
  }

  const temp = Math.round(weatherData.main.temp);
  const bgClass = getBackgroundClass(temp);

  // Once data arrives, show it with dynamic background
  return (
    <section className={`text-center py-12 px-4 md:py-20 md:px-8 ${bgClass} transition-colors duration-500 max-w-2xl mx-auto rounded-3xl shadow-lg my-8`}>
      {/* City name */}
      <h2 className="text-3xl md:text-5xl font-bold mb-4">
        {weatherData.name}
      </h2>
      
      {/* Temperature */}
       <p className="text-5xl md:text-7xl font-bold text-gray-900 mb-4">
  {temp}°C
       </p>
        
      
      {/* Weather condition */}
      <p className="text-lg md:text-2xl text-gray-600 capitalize">
        {weatherData.weather[0].description}
      </p>
      <div className="flex justify-around mt-6 pt-6 border-t border-gray-300">
        <div>
         <p className="text-xs text-gray-500 uppercase">Humidity</p>
         <p className="text-lg font-semibold">{weatherData.main.humidity}%</p>
        </div>
  
      <div>
          <p className="text-xs text-gray-500 uppercase">Wind</p>
          <p className="text-lg font-semibold">{weatherData.wind.speed} m/s</p>
      </div>
  
      <div>
        <p className="text-xs text-gray-500 uppercase">Feels Like</p>
        <p className="text-lg font-semibold">{Math.round(weatherData.main.feels_like)}°</p>
      </div>
     </div>
    </section>
  );
}

export default WeatherDisplay;