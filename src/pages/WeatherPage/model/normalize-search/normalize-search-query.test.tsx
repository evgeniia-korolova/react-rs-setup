import { describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { searchLocations } from '../../../../entities/location/api/searchLocations';
import type { SavedLocation } from '../../../../entities/saved-location/model/saved-location';
import { WeatherPage } from '../../WeatherPage';

const mockState = vi.hoisted(() => ({
  sendEmptyQuery: { value: false },
}));

vi.mock('../../../../entities/location/api/searchLocations', () => ({
  searchLocations: vi.fn(),
}));

const searchLocationsMock = vi.mocked(searchLocations);

const defaultProps: {
  savedLocations: SavedLocation[];
  onSaveLocation: (location: SavedLocation) => void;
  onRemove: (id: string) => void;
} = {
  savedLocations: [],
  onSaveLocation: vi.fn(),
  onRemove: vi.fn(),
};

describe('search query normalization', () => {
  it.each([
    ['  odesa  ', 'Odesa'],
    ['new york', 'New York'],
    ['los angeles', 'Los Angeles'],
    ['санкт-петербург', 'Санкт-Петербург'],
    ['  new   york  ', 'New   York'],
  ])('normalizes %s to %s', async (query, expected) => {
    const user = userEvent.setup();

    searchLocationsMock.mockResolvedValue([]);

    render(<WeatherPage {...defaultProps} />);

    await user.type(screen.getByPlaceholderText('Search for a city...'), query);
    await user.click(screen.getByRole('button', { name: 'Search' }));

    await waitFor(() => {
      expect(searchLocationsMock).toHaveBeenCalledWith(expected, expect.any(AbortSignal));
    });
  });
});

describe('empty search query', () => {
  it('does not search when the query contains only whitespace', async () => {
    const user = userEvent.setup();

    render(<WeatherPage {...defaultProps} />);

    await user.type(screen.getByPlaceholderText('Search for a city...'), '   ');
    await user.click(screen.getByRole('button', { name: 'Search' }));

    expect(searchLocationsMock).not.toHaveBeenCalled();
  });

  it('does not search when normalized query is empty', async () => {
    const user = userEvent.setup();

    mockState.sendEmptyQuery.value = true;

    try {
      render(<WeatherPage {...defaultProps} />);

      await user.click(screen.getByRole('button', { name: 'Search' }));

      expect(searchLocationsMock).not.toHaveBeenCalled();
    } finally {
      mockState.sendEmptyQuery.value = false;
    }
  });
});
