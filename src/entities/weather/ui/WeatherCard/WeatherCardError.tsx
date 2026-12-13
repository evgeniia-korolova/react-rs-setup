export function WeatherCardError() {
  return (
    <div className="weather-card" role="alert">
      <p>😕 Weather data is unavailable</p>
      <p>Please try later</p>
    </div>
  );
}
