import { useState } from 'react';
import { CartPanel } from '../CartPanel/CartPanel';
import styles from './CartWidget.module.css';
import { useCartStore } from '../../../entities/cart/model/cart.store';
import { CartIcon } from '../../../shared/ui/CartIcon/CartIcon';

export function CartWidget() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const items = useCartStore((state) => state.items);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);

  return (
    <div className={styles.cart}>
      <button
        className={styles.button}
        type="button"
        aria-label="Open shopping cart"
        aria-expanded={isCartOpen}
        onClick={() => setIsCartOpen((isOpen) => !isOpen)}
      >
        <CartIcon />
      </button>

      {isCartOpen && (
        <CartPanel
          items={items}
          onClose={() => setIsCartOpen(false)}
          onUpdateQuantity={updateQuantity}
          onRemove={removeItem}
        />
      )}
    </div>
  );
}
