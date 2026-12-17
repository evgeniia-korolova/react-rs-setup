import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CharacterDetailsPlaceholder } from '../CharacterDetailsPlaceholder/CharacterDetailsPlaceholder';

describe('CharacterDetailsPlaceholder', () => {
  it('renders a message when no character is selected', () => {
    render(<CharacterDetailsPlaceholder />);

    expect(screen.getByText('Select a character to view details')).toBeInTheDocument();
  });
});
