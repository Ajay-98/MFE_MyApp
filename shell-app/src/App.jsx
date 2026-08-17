// src/App.jsx
import { useState, lazy, Suspense } from 'react';
import ErrorBoundary from './ErrorBoundary';

const WeatherWidget = lazy(
    () => import ('weatherRemote/WeatherWidget')
  );

const Coords = {
    Chennai: { lat: 12.99, lon: 80.18 },
    Mumbai: { lat: 19.07, lon: 72.87 },
    Delhi: { lat: 28.61, lon: 77.20 },
    Bengaluru: { lat: 12.97, lon: 77.59 },
  };

function App() {
  const [city, setCity] = useState('Chennai');

  const {lat, lon} = Coords[city];

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <aside style={{ width: '200px', background: '#222', color: '#fff', padding: '1rem' }}>
        <h2>Dashboard</h2>
        <nav>
          <p>Home</p>
          <p>Weather</p>
        </nav>
      </aside>

      <main style={{ flex: 1, padding: '1rem' }}>
        <h1>Shell App</h1>
        <label>
          City:{' '}
          <select value={city} onChange={(e) => setCity(e.target.value)}>
            {
              Object.keys(Coords).map(
                (c) => (
                <option key = {c} value={c}>{c}</option>
                )
              )
            }
          </select>
        </label>

        <div style={{ marginTop: '1rem' }}>
          <ErrorBoundary fallback = {<p> Weather Service is unavilable, Kindly check later or reach out to support</p>}>
          <Suspense fallback = {<p>Loading Weather Widget .... Kindly Wait</p>}>
          <WeatherWidget city = {city} lat = {lat} lon = {lon}/>
          </Suspense>
          </ErrorBoundary>
        </div>
      </main>
    </div>
  );
}

export default App;