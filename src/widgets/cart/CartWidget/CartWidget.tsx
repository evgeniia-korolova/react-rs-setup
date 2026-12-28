import { useState } from 'react';
import { CartPanel } from '../CartPanel/CartPanel';
import styles from './CartWidget.module.css';
import { useCartStore } from '../../../entities/cart/model/cart.store';
import { CartIcon } from '../../../shared/ui/CartIcon/CartIcon';
import { selectCartItemCount, selectCartTotal } from '../../../entities/cart/model/cart.selectors';
import { useLocation } from 'react-router';
import { useEscapeKey } from '../../../shared/lib/useEscapeKey/useEscapeKey';

export function CartWidget() {
  const { pathname } = useLocation();

  return <CartWidgetContent key={pathname} />;
}

function CartWidgetContent() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const items = useCartStore((state) => state.items);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const itemCount = useCartStore((state) => selectCartItemCount(state.items));
  const cartTotal = useCartStore((state) => selectCartTotal(state.items));

  useEscapeKey(isCartOpen, () => setIsCartOpen(false));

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
        {itemCount > 0 && (
          <span className={styles.badge}>
            <span className={styles.itemCount}>{itemCount}</span>
            <span aria-hidden="true">:</span>
            <span className={styles.total}>{cartTotal.toFixed(2)} $</span>
          </span>
        )}
      </button>

      <CartPanel
        isOpen={isCartOpen}
        items={items}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={updateQuantity}
        onRemove={removeItem}
      />
    </div>
  );
}
