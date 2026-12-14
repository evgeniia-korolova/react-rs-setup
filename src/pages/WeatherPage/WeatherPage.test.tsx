import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { WeatherPage } from './WeatherPage';
import { searchLocations } from '../../entities/location/api/searchLocations';
import { fetchLocationWeather } from '../../entities/weather/api/fetch-location-weather';
import type { GeocodingLocation } from '../../entities/location/model/types/geocoding-location.interface';
import type { LocationWeather } from '../../entities/location/model/location-weather';
import { createElement } from 'react';

const mockState = vi.hoisted(() => ({
  sendEmptyQuery: { value: false },
}));

vi.mock('../../entities/location/api/searchLocations', () => ({
  searchLocations: vi.fn(),
}));

vi.mock('../../entities/weather/api/fetch-location-weather', () => ({
  fetchLocationWeather: vi.fn(),
}));

vi.mock('../../widgets/location-search/LocationSearch/LocationSearch', async (importOriginal) => {
  const actual =
    await importOriginal<
      typeof import('../../widgets/location-search/LocationSearch/LocationSearch')
    >();

  return {
    ...actual,
    LocationSearch: (props: Parameters<typeof actual.LocationSearch>[0]) => {
      if (mockState.sendEmptyQuery.value) {
        return createElement(
          'button',
          {
            type: 'button',
            onClick: () => props.onSearch(''),
          },
          'Send empty query',
        );
      }

      return createElement(actual.LocationSearch, props);
    },
  };
});

const searchLocationsMock = vi.mocked(searchLocations);
const fetchLocationWeatherMock = vi.mocked(fetchLocationWeather);

const defaultProps = {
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

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});

describe('initial state', () => {
  it('renders the page heading', () => {
    render(<WeatherPage {...defaultProps} />);

    expect(screen.getByRole('heading', { name: 'Weather Dashboard' })).toBeInTheDocument();
  });

  it('renders the location search form', () => {
    render(<WeatherPage {...defaultProps} />);

    expect(screen.getByPlaceholderText('Search for a city...')).toBeInTheDocument();

    expect(screen.getByRole('button', { name: 'Search' })).toBeInTheDocument();
  });

  it('does not display results or messages before searching', () => {
    render(<WeatherPage {...defaultProps} />);

    expect(screen.queryByRole('status')).not.toBeInTheDocument();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(
      screen.queryByText('No locations found. Try to change your query.'),
    ).not.toBeInTheDocument();
  });
});

describe('search states', () => {
  it('displays a loading indicator while searching locations', async () => {
    const user = userEvent.setup();

    let resolveSearch!: (locations: GeocodingLocation[]) => void;

    searchLocationsMock.mockReturnValue(
      new Promise((resolve) => {
        resolveSearch = resolve;
      }),
    );

    render(<WeatherPage {...defaultProps} />);

    await user.type(screen.getByPlaceholderText('Search for a city...'), 'odesa');
    await user.click(screen.getByRole('button', { name: 'Search' }));

    expect(screen.getByRole('status', { name: 'Searching locations' })).toBeInTheDocument();

    resolveSearch([]);
  });

  it('displays an empty state when no locations are found', async () => {
    const user = userEvent.setup();

    searchLocationsMock.mockResolvedValue([]);

    render(<WeatherPage {...defaultProps} />);

    await user.type(screen.getByPlaceholderText('Search for a city...'), 'unknown city');
    await user.click(screen.getByRole('button', { name: 'Search' }));

    expect(
      await screen.findByText('No locations found. Try to change your query.'),
    ).toBeInTheDocument();

    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });
});

describe('weather loading', () => {
  it('displays location cards in loading state while fetching weather', async () => {
    const user = userEvent.setup();

    searchLocationsMock.mockResolvedValue([location]);
    fetchLocationWeatherMock.mockReturnValue(new Promise(() => {}));

    render(<WeatherPage {...defaultProps} />);

    await user.type(screen.getByPlaceholderText('Search for a city...'), 'odesa');
    await user.click(screen.getByRole('button', { name: 'Search' }));

    expect(await screen.findByRole('heading', { name: 'Odesa' })).toBeInTheDocument();
    expect(screen.getByText('Loading weather...')).toBeInTheDocument();

    expect(fetchLocationWeatherMock).toHaveBeenCalledWith(
      location,
      'metric',
      expect.any(AbortSignal),
    );
  });
});
describe('weather loading', () => {
  it('updates only the matching location when weather is loaded', async () => {
    const user = userEvent.setup();

    const secondLocation: GeocodingLocation = {
      ...location,
      id: 2,
      name: 'Kyiv',
      latitude: 50.45,
      longitude: 30.52,
    };

    searchLocationsMock.mockResolvedValue([location, secondLocation]);
    fetchLocationWeatherMock.mockImplementation((item) =>
      Promise.resolve({
        ...weatherResult,
        location: item,
      }),
    );

    render(<WeatherPage {...defaultProps} />);

    await user.type(screen.getByPlaceholderText('Search for a city...'), 'odesa');
    await user.click(screen.getByRole('button', { name: 'Search' }));

    expect(await screen.findAllByText('18 °C')).toHaveLength(2);

    expect(screen.getByRole('heading', { name: 'Kyiv' })).toBeInTheDocument();
  });
});

describe('weather loading', () => {
  it('displays weather data after successful loading', async () => {
    const user = userEvent.setup();

    searchLocationsMock.mockResolvedValue([location]);
    fetchLocationWeatherMock.mockResolvedValue(weatherResult);

    render(<WeatherPage {...defaultProps} />);

    await user.type(screen.getByPlaceholderText('Search for a city...'), 'odesa');
    await user.click(screen.getByRole('button', { name: 'Search' }));

    expect(await screen.findByText('18 °C')).toBeInTheDocument();
    expect(screen.queryByText('Loading weather...')).not.toBeInTheDocument();
  });
});

describe('location selection', () => {
  it('displays weather details after selecting a location', async () => {
    const user = userEvent.setup();

    searchLocationsMock.mockResolvedValue([location]);
    fetchLocationWeatherMock.mockResolvedValue(weatherResult);

    render(<WeatherPage {...defaultProps} />);

    await user.type(screen.getByPlaceholderText('Search for a city...'), 'odesa');
    await user.click(screen.getByRole('button', { name: 'Search' }));

    await user.click(await screen.findByRole('button', { name: 'See details' }));

    expect(screen.getByRole('button', { name: 'Save location' })).toBeInTheDocument();
  });
});
