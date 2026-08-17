// src/App.jsx
import { useState, lazy, Suspense } from 'react';
import ErrorBoundary from './ErrorBoundary';

function App() {
  const [city, setCity] = useState('Chennai');
  const WeatherWidget = lazy(
    () => import ('weatherRemote/WeatherWidget')
  );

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
          <input value={city} onChange={(e) => setCity(e.target.value)} />
        </label>

        <div style={{ marginTop: '1rem' }}>
          <ErrorBoundary fallback = {<p> Weather Service is unavilable, Kindly check later or reach out to support</p>}>
          <Suspense fallback = {<p>Loading Weather Widget .... Kindly Wait</p>}>
          <WeatherWidget city = {city}/>
          </Suspense>
          </ErrorBoundary>
        </div>
      </main>
    </div>
  );
}

export default App;