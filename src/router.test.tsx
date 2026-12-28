import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createTestRouter } from './router';
import userEvent from '@testing-library/user-event';
import { render, screen, waitFor } from '@testing-library/react';
import { App } from './App';

const mockProducts = [
  {
    id: 1,
    title: 'Test product',
    price: 99.99,
    description: 'Test description',
    category: 'electronics',
    image: 'https://example.com/image.jpg',
    rating: {
      rate: 4.5,
      count: 10,
    },
  },
];

beforeEach(() => {
  vi.stubGlobal(
    'fetch',
    vi.fn().mockImplementation((url: string) =>
      Promise.resolve({
        ok: true,
        status: 200,
        json: () => Promise.resolve(url.endsWith('/1') ? mockProducts[0] : mockProducts),
      }),
    ),
  );
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('Router navigation', () => {
  it('navigates from catalog to product details and back', async () => {
    const user = userEvent.setup();
    const router = createTestRouter();

    render(<App router={router} />);

    expect(await screen.findByText('Test product')).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: /details/iu }));

    expect(await screen.findByRole('heading', { name: 'Product details' })).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: /back to catalog/iu }));

    await waitFor(() => {
      expect(router.state.location.pathname).toBe('/');
      expect(router.state.navigation.state).toBe('idle');
    });

    expect(await screen.findByText('Test product')).toBeInTheDocument();

    expect(await screen.findByText('Test product')).toBeInTheDocument();
  });
});
