import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { LocationSearch } from './LocationSearch';

const onSearch = vi.fn();

beforeEach(() => {
  onSearch.mockClear();
});

describe('LocationSearch rendering', () => {
  it('renders search input and button', () => {
    render(<LocationSearch onSearch={onSearch} />);

    expect(screen.getByRole('searchbox')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Search' })).toBeInTheDocument();
  });
});

describe('LocationSearch updates input', () => {
  it('updates input value when typing', () => {
    render(<LocationSearch onSearch={onSearch} />);

    const input = screen.getByRole('searchbox');

    fireEvent.change(input, { target: { value: 'Odesa' } });

    expect(input).toHaveValue('Odesa');
  });
});

describe('LocationSearch form submission', () => {
  it('calls onSearch with trimmed query', () => {
    render(<LocationSearch onSearch={onSearch} />);

    fireEvent.change(screen.getByRole('searchbox'), {
      target: { value: '  Odesa  ' },
    });

    const form = screen.getByRole('searchbox').closest('form');

    if (!form) {
      throw new Error('Search form not found');
    }

    fireEvent.submit(form);

    expect(onSearch).toHaveBeenCalledExactlyOnceWith('Odesa');
  });

  it('does not call onSearch with an empty query', () => {
    render(<LocationSearch onSearch={onSearch} />);

    const form = screen.getByRole('searchbox').closest('form');

    if (!form) {
      throw new Error('Search form not found');
    }

    fireEvent.submit(form);

    expect(onSearch).not.toHaveBeenCalled();
  });
});
describe('LocationSearch form submission', () => {
  it('does not call onSearch when query contains only spaces', () => {
    render(<LocationSearch onSearch={onSearch} />);

    fireEvent.change(screen.getByRole('searchbox'), {
      target: { value: '   ' },
    });

    const form = screen.getByRole('searchbox').closest('form');

    if (!form) {
      throw new Error('Search form not found');
    }

    fireEvent.submit(form);

    expect(onSearch).not.toHaveBeenCalled();
  });
});
