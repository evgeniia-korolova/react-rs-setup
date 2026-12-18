import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ErrorMessage } from './ErrorMessage';

describe('ErrorMessage', () => {
  it('renders the error message', () => {
    render(<ErrorMessage message="Failed to load character." />);

    expect(screen.getByText('Failed to load character.')).toBeInTheDocument();
  });
});
