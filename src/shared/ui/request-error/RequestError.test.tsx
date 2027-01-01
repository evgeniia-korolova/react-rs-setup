import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { RequestError } from './RequestError';

describe('RequestError offline state', () => {
  it('displays a connection message when request is paused', () => {
    render(<RequestError error={undefined} isPaused />);

    expect(screen.getByRole('alert')).toHaveTextContent('Please check your internet connection.');
  });
});

describe('RequestError error state', () => {
  it('displays the error message', () => {
    render(
      <RequestError
        error={new Error('GitHub service is temporarily unavailable.')}
        isPaused={false}
      />,
    );

    expect(screen.getByRole('alert')).toHaveTextContent(
      'GitHub service is temporarily unavailable.',
    );
  });

  it('displays a fallback message for unknown errors', () => {
    render(<RequestError error="Unexpected error" isPaused={false} />);

    expect(screen.getByRole('alert')).toHaveTextContent('Something went wrong. Please try again.');
  });
});
