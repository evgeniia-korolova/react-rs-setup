import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createTestRouter } from './router';
import userEvent from '@testing-library/user-event';
import { render, screen } from '@testing-library/react';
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

describe('Router navigation', () => {
  beforeEach(() => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        status: 200,
        json: vi.fn().mockResolvedValue(mockProducts),
      }),
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('navigates from catalog to product details and back', async () => {
    const user = userEvent.setup();
    const router = createTestRouter();

    render(<App router={router} />);

    expect(await screen.findByText('Test product')).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: /details/iu }));

    expect(await screen.findByRole('heading', { name: 'Product details' })).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: /back to catalog/iu }));

    expect(await screen.findByText('Test product')).toBeInTheDocument();
  });
});
