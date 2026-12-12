import { useEffect } from 'react';
import { searchLocations } from './entities/location/api/searchLocations';
import { WeatherPage } from './pages/WeatherPage/WeatherPage';

import './App.css';

/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to fill in
 * the whole Weather Dashboard here — read TASK.md, plan the approach with your
 * assistant, and build it in small, understood steps. Replace this component as
 * you go, and record each decision in CHANGELOG.md.
 */
export function App() {
  useEffect(() => {
    searchLocations('Odesa')
      .then((data) => {
        console.log('Geocoding response:', data);
      })
      .catch((error: unknown) => {
        console.error('Geocoding error:', error);
      });
  }, []);
  return (
    <main>
      <WeatherPage />
    </main>
  );
}
