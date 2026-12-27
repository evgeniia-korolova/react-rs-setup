import { create, type StateCreator } from 'zustand';
import type { Product } from '../../product/model/product';
import type { CartItem } from './cart-item';
import { devtools, persist } from 'zustand/middleware';
import type {} from '@redux-devtools/extension';

interface CartState {
  items: CartItem[];
  addItem: (product: Product) => void;
  removeItem: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
}

const store: StateCreator<
  CartState,
  [['zustand/devtools', never], ['zustand/persist', unknown]]
> = (set) => ({
  items: [],

  addItem: (product) => {
    set(
      (state) => {
        const existingItem = state.items.find((item) => item.product.id === product.id);

        if (existingItem) {
          return {
            items: state.items.map((item) =>
              item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
            ),
          };
        }

        return {
          items: [...state.items, { product, quantity: 1 }],
        };
      },
      false,
      'cart/addItem',
    );
  },

  removeItem: (productId) => {
    set(
      (state) => ({
        items: state.items.filter((item) => item.product.id !== productId),
      }),
      undefined,
      'cart/removeItem',
    );
  },

  updateQuantity: (productId, quantity) => {
    set(
      (state) => ({
        items: state.items.map((item) =>
          item.product.id === productId ? { ...item, quantity: Math.max(1, quantity) } : item,
        ),
      }),
      undefined,
      'cart/updateQuantity',
    );
  },

  clearCart: () => {
    set({ items: [] }, undefined, 'cart/clearCart');
  },
});

export const useCartStore = create<CartState>()(
  devtools(
    persist(store, {
      name: 'mini-shop-cart',
      partialize: (state) => ({ items: state.items }),
    }),
    { name: 'CartStore' },
  ),
);
