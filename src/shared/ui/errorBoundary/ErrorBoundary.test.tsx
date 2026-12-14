import userEvent from '@testing-library/user-event';
import { render, screen } from '@testing-library/react';
import { useState, type ReactNode } from 'react';
import { ErrorBoundary } from './ErrorBoundary';

function BrokenChild(): ReactNode {
  throw new Error('Render failed');
}

function RecoverableChild({ shouldThrow }: { shouldThrow: boolean }): ReactNode {
  if (shouldThrow) {
    throw new Error('Render failed');
  }

  return <p>Recovered successfully</p>;
}

function RecoverableBoundaryHarness() {
  const [shouldThrow, setShouldThrow] = useState(true);

  return (
    <>
      <button type="button" onClick={() => setShouldThrow(false)}>
        Resolve render error
      </button>
      <button type="button" onClick={() => setShouldThrow(true)}>
        Cause render error
      </button>
      <ErrorBoundary>
        <RecoverableChild shouldThrow={shouldThrow} />
      </ErrorBoundary>
    </>
  );
}

beforeEach(() => {
  vi.spyOn(console, 'error').mockImplementation(() => {});
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe('ErrorBoundary rendering', () => {
  it('renders children when there is no error', () => {
    render(
      <ErrorBoundary>
        <p>Content</p>
      </ErrorBoundary>,
    );

    expect(screen.getByText('Content')).toBeInTheDocument();
  });

  it('renders fallback when a child throws an error', () => {
    render(
      <ErrorBoundary>
        <BrokenChild />
      </ErrorBoundary>,
    );

    expect(screen.getByRole('img', { name: 'Error' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Try again' })).toBeInTheDocument();
  });
});

describe('ErrorBoundary error handling', () => {
  it('logs the caught error', () => {
    render(
      <ErrorBoundary>
        <BrokenChild />
      </ErrorBoundary>,
    );

    expect(console.error).toHaveBeenCalledWith(
      'ErrorBoundary caught an error:',
      expect.any(Error),
      expect.any(Object),
    );
  });
});

describe('ErrorBoundary reset', () => {
  it('renders children again after the render error is resolved and reset', async () => {
    const user = userEvent.setup();
    render(<RecoverableBoundaryHarness />);

    expect(screen.getByRole('img', { name: 'Error' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Resolve render error' }));
    expect(screen.getByRole('img', { name: 'Error' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Try again' }));

    expect(screen.getByText('Recovered successfully')).toBeInTheDocument();
  });
});

describe('ErrorBoundary repeated errors', () => {
  it('renders fallback again when a child throws after recovery', async () => {
    const user = userEvent.setup();
    render(<RecoverableBoundaryHarness />);

    await user.click(screen.getByRole('button', { name: 'Resolve render error' }));
    await user.click(screen.getByRole('button', { name: 'Try again' }));
    expect(screen.getByText('Recovered successfully')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Cause render error' }));

    expect(screen.getByRole('img', { name: 'Error' })).toBeInTheDocument();
  });
});
