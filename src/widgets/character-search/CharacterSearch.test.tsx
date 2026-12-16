import { act, render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter, useLocation, useNavigate } from 'react-router';
import { describe, expect, it } from 'vitest';
import CharacterSearch from './CharacterSearch';
import { vi } from 'vitest';
import { userEvent } from '@testing-library/user-event';

function LocationDisplay() {
  const location = useLocation();

  return <output>{location.search}</output>;
}

function HistoryControls() {
  const navigate = useNavigate();

  return <button onClick={() => navigate(-1)}>Back</button>;
}

afterEach(() => {
  vi.useRealTimers();
});

describe('CharacterSearch', () => {
  it('renders the search input', () => {
    render(
      <MemoryRouter>
        <CharacterSearch />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole('searchbox', {
        name: 'Search characters',
      }),
    ).toBeInTheDocument();
  });

  it('updates the input value immediately', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <CharacterSearch />
      </MemoryRouter>,
    );

    const input = screen.getByRole('searchbox', {
      name: 'Search characters',
    });

    await user.type(input, 'rick');

    expect(input).toHaveValue('rick');
  });
});

describe('CharacterSearch URL updates', () => {
  it('updates search params after debounce and resets page', async () => {
    vi.useFakeTimers();

    render(
      <MemoryRouter initialEntries={['/?page=3']}>
        <CharacterSearch />
        <LocationDisplay />
      </MemoryRouter>,
    );

    fireEvent.change(screen.getByRole('searchbox', { name: 'Search characters' }), {
      target: { value: 'rick' },
    });

    await act(async () => {
      await vi.advanceTimersByTimeAsync(500);
    });

    expect(screen.getByText('?page=1&search=rick')).toBeInTheDocument();
  });
});

describe('CharacterSearch URL cleanup', () => {
  it('removes search param when input is cleared', async () => {
    vi.useFakeTimers();

    render(
      <MemoryRouter initialEntries={['/?page=3&search=rick']}>
        <CharacterSearch />
        <LocationDisplay />
      </MemoryRouter>,
    );

    fireEvent.change(screen.getByRole('searchbox', { name: 'Search characters' }), {
      target: { value: '' },
    });

    await act(async () => {
      await vi.advanceTimersByTimeAsync(500);
    });

    expect(screen.getByText('?page=1')).toBeInTheDocument();
  });

  it('does not update URL when search value is unchanged', async () => {
    vi.useFakeTimers();

    render(
      <MemoryRouter initialEntries={['/?page=3&search=rick']}>
        <CharacterSearch />
        <LocationDisplay />
      </MemoryRouter>,
    );

    await act(async () => {
      await vi.advanceTimersByTimeAsync(500);
    });

    expect(screen.getByText('?page=3&search=rick')).toBeInTheDocument();
  });
});

describe('CharacterSearch URL synchronization', () => {
  it('restores the input value on Back without reverting the URL', async () => {
    vi.useFakeTimers();

    render(
      <MemoryRouter initialEntries={['/?page=1&search=rick']}>
        <CharacterSearch />
        <LocationDisplay />
        <HistoryControls />
      </MemoryRouter>,
    );

    const input = screen.getByRole('searchbox', {
      name: 'Search characters',
    });

    fireEvent.change(input, { target: { value: 'morty' } });

    await act(async () => {
      await vi.advanceTimersByTimeAsync(500);
    });

    expect(screen.getByText('?page=1&search=morty')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Back' }));

    expect(screen.getByRole('searchbox', { name: 'Search characters' })).toHaveValue('rick');

    await act(async () => {
      await vi.advanceTimersByTimeAsync(500);
    });

    expect(screen.getByRole('searchbox', { name: 'Search characters' })).toHaveValue('rick');
  });
});
