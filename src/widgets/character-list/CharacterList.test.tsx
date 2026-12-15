import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import CharacterList from './CharacterList';

describe('CharacterList', () => {
  it('renders the character list placeholder', () => {
    render(<CharacterList />);

    expect(screen.getByText('Character List')).toBeInTheDocument();
  });
});
