import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { SearchBar } from './SearchBar';

describe('SearchBar', () => {
  it('renders the current search value', () => {
    render(<SearchBar value="react" onChange={vi.fn()} />);

    expect(screen.getByRole('searchbox', { name: 'Search GitHub repositories' })).toHaveValue(
      'react',
    );
  });

  it('calls onChange with the new value', () => {
    const onChange = vi.fn();

    render(<SearchBar value="" onChange={onChange} />);

    fireEvent.change(screen.getByRole('searchbox'), {
      target: { value: 'typescript' },
    });

    expect(onChange).toHaveBeenCalledWith('typescript');
  });
});
