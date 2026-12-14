import userEvent from '@testing-library/user-event';
import { render, screen, waitFor } from '@testing-library/react';
import type { LocationWeather } from '../../entities/location/model/location-weather';
import type { GeocodingLocation } from '../../entities/location/model/types/geocoding-location.interface';
import { searchLocations } from '../../entities/location/api/searchLocations';
import { WeatherPage } from './WeatherPage';
import { fetchLocationWeather } from '../../entities/weather/api/fetch-location-weather';
import type { SavedLocation } from '../../entities/saved-location/model/saved-location';

vi.mock('../../entities/location/api/searchLocations', () => ({
  searchLocations: vi.fn(),
}));

vi.mock('../../entities/weather/api/fetch-location-weather', () => ({
  fetchLocationWeather: vi.fn(),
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

const weatherErrorResult: LocationWeather = {
  location,
  weather: null,
  status: 'error',
  error: 'Weather API is unavailable',
};

describe('weather errors', () => {
  it('displays an error state when weather loading fails', async () => {
    const user = userEvent.setup();

    searchLocationsMock.mockResolvedValue([location]);
    fetchLocationWeatherMock.mockResolvedValue(weatherErrorResult);

    render(<WeatherPage {...defaultProps} />);

    await user.type(screen.getByPlaceholderText('Search for a city...'), 'odesa');
    await user.click(screen.getByRole('button', { name: 'Search' }));

    expect(await screen.findByRole('alert')).toHaveTextContent('Weather data is unavailable');
    expect(screen.getByText('Please try later')).toBeInTheDocument();
  });
});

describe('weather cancellation', () => {
  it('ignores weather errors when the search is aborted', async () => {
    const user = userEvent.setup();

    let rejectWeather!: (error: Error) => void;

    searchLocationsMock.mockResolvedValueOnce([location]).mockResolvedValueOnce([]);

    fetchLocationWeatherMock.mockImplementationOnce(
      () =>
        new Promise((_, reject) => {
          rejectWeather = reject;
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

    rejectWeather(new Error('Request aborted'));

    await waitFor(() => {
      expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    });
  });
});

describe('search errors', () => {
  it('does not display an error when location search is aborted', async () => {
    const user = userEvent.setup();

    let rejectSearch!: (error: Error) => void;

    searchLocationsMock
      .mockImplementationOnce(
        () =>
          new Promise((_, reject) => {
            rejectSearch = reject;
          }),
      )
      .mockResolvedValueOnce([]);

    render(<WeatherPage {...defaultProps} />);

    const input = screen.getByPlaceholderText('Search for a city...');

    await user.type(input, 'odesa');
    await user.click(screen.getByRole('button', { name: 'Search' }));

    await user.clear(input);
    await user.type(input, 'kyiv');
    await user.click(screen.getByRole('button', { name: 'Search' }));

    rejectSearch(new Error('Request aborted'));

    await waitFor(() => {
      expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    });
  });
});

describe('search errors', () => {
  it('displays an error message when location search fails', async () => {
    const user = userEvent.setup();

    searchLocationsMock.mockRejectedValue(new Error('Location search failed'));

    render(<WeatherPage {...defaultProps} />);

    await user.type(screen.getByPlaceholderText('Search for a city...'), 'odesa');
    await user.click(screen.getByRole('button', { name: 'Search' }));

    expect(await screen.findByRole('alert')).toHaveTextContent('Location search failed');
  });

  it('displays a fallback error message when location search fails with a non-Error value', async () => {
    const user = userEvent.setup();

    searchLocationsMock.mockRejectedValue('unexpected failure');

    render(<WeatherPage {...defaultProps} />);

    await user.type(screen.getByPlaceholderText('Search for a city...'), 'odesa');
    await user.click(screen.getByRole('button', { name: 'Search' }));

    expect(await screen.findByRole('alert')).toHaveTextContent('Failed to search locations');
  });
});
