import { searchLocations } from '../../../../entities/location/api/searchLocations';
import { fetchLocationWeather } from '../../../../entities/weather/api/fetch-location-weather';
import type { GeocodingLocation } from '../../../../entities/location/model/types/geocoding-location.interface';

import { loadLocationsWeather } from './load-locations-weather';
import type { LocationWeather } from '../../../../entities/location/model/location-weather';
import type { Dispatch, SetStateAction } from 'react';
import userEvent from '@testing-library/user-event';
import { render, screen, waitFor } from '@testing-library/react';
import { WeatherPage } from '../../WeatherPage';
import type { SavedLocation } from '../../../../entities/saved-location/model/saved-location';

vi.mock('../../../../entities/weather/api/fetch-location-weather', () => ({
  fetchLocationWeather: vi.fn(),
}));

vi.mock('../../../../entities/location/api/searchLocations', () => ({
  searchLocations: vi.fn(),
}));

const searchLocationsMock = vi.mocked(searchLocations);
const fetchLocationWeatherMock = vi.mocked(fetchLocationWeather);
const defaultProps: {
  savedLocations: SavedLocation[];
  onSaveLocation: (location: SavedLocation) => void;
  onRemove: (id: string) => void;
} = {
  savedLocations: [],
  onSaveLocation: vi.fn(),
  onRemove: vi.fn(),
};

const location: GeocodingLocation = {
  id: 1,
  name: 'Odesa',
  country: 'Ukraine',
  region: 'Odesa Oblast',
  featureCode: 'PPLA',
  featureName: 'seat of a first-order administrative division',
  latitude: 46.48,
  longitude: 30.73,
};

const weatherResult: LocationWeather = {
  location,
  weather: {
    temperature: 18,
    precipitation: 0,
    windSpeed: 12,
    code: 1,
    fetchedAt: Date.now(),
    units: 'metric',
  },
  status: 'success',
};

describe('loadLocationsWeather - initial state', () => {
  it('sets all locations to loading state before fetching weather', async () => {
    const controller = new AbortController();
    const setLocations = vi.fn<Dispatch<SetStateAction<LocationWeather[]>>>();

    fetchLocationWeatherMock.mockResolvedValue(weatherResult);

    await loadLocationsWeather([location], controller, 'metric', setLocations);

    expect(setLocations).toHaveBeenNthCalledWith(1, [
      {
        location,
        weather: null,
        status: 'loading',
      },
    ]);
  });
});

describe('loadLocationsWeather - error handling', () => {
  it('displays an error state when weather loading throws an unexpected error', async () => {
    const user = userEvent.setup();

    searchLocationsMock.mockResolvedValue([location]);
    fetchLocationWeatherMock.mockRejectedValue(new Error('Weather service failed'));

    render(<WeatherPage {...defaultProps} />);

    await user.type(screen.getByPlaceholderText('Search for a city...'), 'odesa');
    await user.click(screen.getByRole('button', { name: 'Search' }));

    expect(await screen.findByRole('alert')).toHaveTextContent('Weather data is unavailable');
    expect(screen.getByText('Please try later')).toBeInTheDocument();
  });

  it('handles weather loading failure with a non-Error value', async () => {
    const user = userEvent.setup();

    searchLocationsMock.mockResolvedValue([location]);
    fetchLocationWeatherMock.mockRejectedValue('unexpected failure');

    render(<WeatherPage {...defaultProps} />);

    await user.type(screen.getByPlaceholderText('Search for a city...'), 'odesa');
    await user.click(screen.getByRole('button', { name: 'Search' }));

    expect(await screen.findByRole('alert')).toHaveTextContent('Weather data is unavailable');
  });
});

describe('loadLocationsWeather - partial failure', () => {
  it('preserves successfully loaded locations when another weather request fails', async () => {
    const user = userEvent.setup();

    const secondLocation: GeocodingLocation = {
      ...location,
      id: 2,
      name: 'Kyiv',
      latitude: 50.45,
      longitude: 30.52,
    };

    searchLocationsMock.mockResolvedValue([location, secondLocation]);

    fetchLocationWeatherMock.mockImplementation((item) => {
      if (item.id === location.id) {
        return Promise.resolve({
          ...weatherResult,
          location: item,
        });
      }

      return Promise.reject(new Error('Weather service failed'));
    });

    render(<WeatherPage {...defaultProps} />);

    await user.type(screen.getByPlaceholderText('Search for a city...'), 'odesa');
    await user.click(screen.getByRole('button', { name: 'Search' }));

    expect(await screen.findByRole('alert')).toHaveTextContent('Weather data is unavailable');

    expect(await screen.findByText('18 °C')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Odesa' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Kyiv' })).toBeInTheDocument();
  });
});

describe('loadLocationsWeather - cancellation', () => {
  it('ignores weather results when the search is aborted', async () => {
    const user = userEvent.setup();

    let resolveWeather!: (result: LocationWeather) => void;

    searchLocationsMock.mockResolvedValueOnce([location]).mockResolvedValueOnce([]);

    fetchLocationWeatherMock.mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          resolveWeather = resolve;
        }),
    );

    render(<WeatherPage {...defaultProps} />);

    const input = screen.getByPlaceholderText('Search for a city...');

    await user.type(input, 'odesa');
    await user.click(screen.getByRole('button', { name: 'Search' }));

    await screen.findByText('Loading weather...');

    await user.clear(input);
    await user.type(input, 'kyiv');
    await user.click(screen.getByRole('button', { name: 'Search' }));

    resolveWeather(weatherResult);

    await waitFor(() => {
      expect(screen.queryByText('Loading weather...')).not.toBeInTheDocument();
    });

    expect(screen.queryByRole('heading', { name: location.name })).not.toBeInTheDocument();
  });
});
