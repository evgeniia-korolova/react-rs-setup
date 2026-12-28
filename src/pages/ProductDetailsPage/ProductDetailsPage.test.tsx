import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import userEvent from '@testing-library/user-event';
import { render, screen } from '@testing-library/react';

import { useCartStore } from '../../entities/cart/model/cart.store';
import { createTestRouter } from '../../router';
import { App } from '../../App';

const mockProduct = {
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
};

beforeEach(() => {
  useCartStore.getState().clearCart();

  vi.stubGlobal(
    'fetch',
    vi.fn().mockImplementation((url: string) =>
      Promise.resolve({
        ok: true,
        status: 200,
        json: () => Promise.resolve(url.endsWith('/1') ? mockProduct : [mockProduct]),
      }),
    ),
  );
});

afterEach(() => {
  vi.unstubAllGlobals();
  useCartStore.getState().clearCart();
});

describe('ProductDetailsPage', () => {
  it('renders product details', async () => {
    const router = createTestRouter(['/products/1']);

    render(<App router={router} />);

    expect(await screen.findByRole('heading', { name: 'Test product' })).toBeInTheDocument();
    expect(screen.getByText('99.99 $')).toBeInTheDocument();
    expect(screen.getByText('Test description')).toBeInTheDocument();

    const image = screen.getByRole('img', { name: 'Test product' });
    expect(image).toHaveAttribute('src', mockProduct.image);
  });

  it('adds product to cart', async () => {
    const user = userEvent.setup();
    const router = createTestRouter(['/products/1']);

    render(<App router={router} />);

    await user.click(await screen.findByRole('button', { name: 'Add to cart' }));

    expect(useCartStore.getState().items).toEqual([
      {
        product: expect.objectContaining({
          id: 1,
          title: 'Test product',
        }),
        quantity: 1,
      },
    ]);
  });
});
