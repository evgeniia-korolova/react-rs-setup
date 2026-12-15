import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import CharacterDetails from './CharacterDetails';

describe('CharacterDetails', () => {
  it('renders a message when no character is selected', () => {
    render(<CharacterDetails />);

    expect(screen.getByText('Select a character to view details')).toBeInTheDocument();
  });
});
