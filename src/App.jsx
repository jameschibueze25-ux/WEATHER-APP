import { useState } from 'react';
import Header from './Components/Header';
import SearchBar from './Components/SearchBar';
import WeatherDisplay from './Components/WeatherDisplay';
import bgImage from './weather_app_redesign.jpg';
function App() {
  const [searchTerm, setSearchTerm] = useState("");
   console.log("Search term in App component:", searchTerm);

    return (
        <div
            className="app min-h-screen"
            style={{
                backgroundImage: `url(${bgImage})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
            }}
        >
            <Header />
            <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
            <WeatherDisplay searchTerm={searchTerm} />
        </div>
    );
}

export default App;