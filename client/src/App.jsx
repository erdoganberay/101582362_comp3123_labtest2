import './App.css';
import { useEffect, useState } from 'react';
import axios from 'axios';



export default function App() {
  const [city, setCity] = useState('Toronto');
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  const getWeather = async () => {
    try {
      setError('');
      const res = await axios.get('/api/weather', { params: { city } });
      setData(res.data);

    } catch (err) {
      setData(null);
      setError(err.response?.data?.message || 'error');
    }
  };

  useEffect(() => {
    getWeather();
  }, []);

  return (
    <div className="app">
      <h1>Enter City For Forecast</h1>
      <input className="input" value={city} onChange={(e) => setCity(e.target.value)} />
      <button className='btn' onClick={getWeather}>Search</button>

      {error && <p>{error}</p>}

      
      {data && (
          <div>
            <img
              src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`}
              alt={data.weather[0].description}
            />
            <p>Weather: {data.weather[0].main} ({data.weather[0].description})</p>
            <p>Temperature: {data.main.temp} °C</p>
          </div>
    )}



    </div>
  );
}
