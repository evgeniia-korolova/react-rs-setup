import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { useCartStore } from '../../../entities/cart/model/cart.store';
import { CartWidget } from './CartWidget';
import type { Product } from '../../../entities/product/model/product';
import { Link, MemoryRouter } from 'react-router';
import styles from './CartWidget.module.css';

const product: Product = {
  id: 1,
  title: 'Test product',
  price: 25,
  description: 'Test description',
  category: 'electronics',
  imageUrl: '/test.jpg',
  rating: { rate: 4.5, count: 10 },
};

function renderCartWidget() {
  return render(
    <MemoryRouter>
      <CartWidget />
    </MemoryRouter>,
  );
}

beforeEach(() => {
  useCartStore.getState().clearCart();
});

describe('CartWidget', () => {
  it('renders cart button in closed state', () => {
    renderCartWidget();

    expect(screen.getByRole('button', { name: 'Open shopping cart' })).toHaveAttribute(
      'aria-expanded',
      'false',
    );

    expect(screen.getByLabelText('Shopping cart', { selector: 'section' })).not.toBeVisible();
  });

  it('opens cart panel when cart button is clicked', async () => {
    const user = userEvent.setup();

    renderCartWidget();

    await user.click(screen.getByRole('button', { name: 'Open shopping cart' }));

    expect(
      screen.getByRole('region', {
        name: 'Shopping cart',
        hidden: false,
      }),
    ).toBeVisible();
  });

  it('closes cart panel when close button is clicked', async () => {
    const user = userEvent.setup();

    renderCartWidget();

    await user.click(screen.getByRole('button', { name: 'Open shopping cart' }));
    await user.click(screen.getByRole('button', { name: 'Close cart' }));

    expect(screen.getByLabelText('Shopping cart', { selector: 'section' })).not.toBeVisible();
  });

  it('displays the total item count in the cart badge', () => {
    useCartStore.getState().addItem(product);
    useCartStore.getState().addItem(product);

    renderCartWidget();

    expect(screen.getByText('2', { selector: `.${styles.itemCount}` })).toBeInTheDocument();
    expect(screen.getByText('50.00 $')).toBeInTheDocument();
  });
});

describe('CartWidget state on navigation', () => {
  it('closes cart panel on route change without clearing cart items', async () => {
    const user = userEvent.setup();

    useCartStore.getState().addItem(product);

    render(
      <MemoryRouter>
        <CartWidget />
        <Link to="/products">Products</Link>
      </MemoryRouter>,
    );

    await user.click(screen.getByRole('button', { name: 'Open shopping cart' }));

    expect(
      screen.getByRole('region', {
        name: 'Shopping cart',
        hidden: false,
      }),
    ).toBeVisible();

    await user.click(screen.getByRole('link', { name: 'Products' }));

    expect(screen.getByLabelText('Shopping cart', { selector: 'section' })).not.toBeVisible();

    expect(useCartStore.getState().items).toHaveLength(1);
  });
});

describe('CartWidget keyboard interactions', () => {
  it('closes cart panel when Escape is pressed', async () => {
    const user = userEvent.setup();

    renderCartWidget();

    await user.click(screen.getByRole('button', { name: 'Open shopping cart' }));
    await user.keyboard('{Escape}');

    expect(screen.getByLabelText('Shopping cart', { selector: 'section' })).not.toBeVisible();
  });
});
