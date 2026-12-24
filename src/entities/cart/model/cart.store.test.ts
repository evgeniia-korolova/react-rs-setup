import { beforeEach, describe, expect, it } from 'vitest';
import { useCartStore } from './cart.store';
import type { Product } from '../../product/model/product';

function createProduct(id: number): Product {
  return {
    id,
    title: `Product ${id}`,
    price: 10,
    description: 'Test description',
    category: 'electronics',
    imageUrl: 'https://example.com/image.jpg',
    rating: {
      rate: 4.5,
      count: 10,
    },
  };
}

beforeEach(() => {
  useCartStore.getState().clearCart();
});

describe('cart store', () => {
  it('has an empty cart initially', () => {
    expect(useCartStore.getState().items).toEqual([]);
  });

  it('adds a new product to the cart with quantity 1', () => {
    const product = createProduct(1);

    useCartStore.getState().addItem(product);

    expect(useCartStore.getState().items).toEqual([
      {
        product,
        quantity: 1,
      },
    ]);
  });

  it('increases quantity when adding an existing product', () => {
    const product = createProduct(1);
    const { addItem } = useCartStore.getState();

    addItem(product);
    addItem(product);

    expect(useCartStore.getState().items).toEqual([
      {
        product,
        quantity: 2,
      },
    ]);
  });

  it('keeps other products unchanged when adding an existing product', () => {
    const { addItem } = useCartStore.getState();
    const firstProduct = createProduct(1);
    const secondProduct = createProduct(2);

    addItem(firstProduct);
    addItem(secondProduct);
    addItem(firstProduct);

    expect(useCartStore.getState().items).toEqual([
      { product: firstProduct, quantity: 2 },
      { product: secondProduct, quantity: 1 },
    ]);
  });
});

describe('removeItem', () => {
  it('removes a product by id', () => {
    const { addItem, removeItem } = useCartStore.getState();
    addItem(createProduct(1));
    addItem(createProduct(2));

    removeItem(1);

    expect(useCartStore.getState().items).toHaveLength(1);
    expect(useCartStore.getState().items[0].product.id).toBe(2);
  });
});

describe('updateQuantity', () => {
  it('updates product quantity', () => {
    const { addItem, updateQuantity } = useCartStore.getState();
    addItem(createProduct(1));

    updateQuantity(1, 3);
    expect(useCartStore.getState().items).toHaveLength(1);
    expect(useCartStore.getState().items[0].product.id).toBe(1);

    expect(useCartStore.getState().items[0].quantity).toBe(3);
  });

  it('does not allow quantity below 1', () => {
    const { addItem, updateQuantity } = useCartStore.getState();
    addItem(createProduct(1));

    updateQuantity(1, 0);

    expect(useCartStore.getState().items[0].quantity).toBe(1);
  });

  it('keeps other products unchanged when updating quantity', () => {
    const { addItem, updateQuantity } = useCartStore.getState();
    const firstProduct = createProduct(1);
    const secondProduct = createProduct(2);

    addItem(firstProduct);
    addItem(secondProduct);

    updateQuantity(1, 3);

    expect(useCartStore.getState().items).toEqual([
      { product: firstProduct, quantity: 3 },
      { product: secondProduct, quantity: 1 },
    ]);
  });
});

describe('clearCart', () => {
  it('removes all products from the cart', () => {
    const { addItem, clearCart } = useCartStore.getState();

    addItem(createProduct(1));
    addItem(createProduct(2));

    clearCart();

    expect(useCartStore.getState().items).toEqual([]);
  });
});

describe('localStorage persistance', () => {
  it('persists cart items to localStorage', () => {
    const product = createProduct(1);

    useCartStore.getState().addItem(product);

    const savedCart = localStorage.getItem('mini-shop-cart');

    expect(savedCart).not.toBeNull();
    expect(JSON.parse(savedCart!).state.items).toEqual([{ product, quantity: 1 }]);
  });

  it('rehydrates cart items from localStorage', () => {
    const product = createProduct(1);

    localStorage.setItem(
      'mini-shop-cart',
      JSON.stringify({
        state: {
          items: [{ product, quantity: 2 }],
        },
        version: 0,
      }),
    );

    useCartStore.persist.rehydrate();

    expect(useCartStore.getState().items).toEqual([{ product, quantity: 2 }]);
  });
});
