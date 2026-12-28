import type { CartItem } from '../../../entities/cart/model/cart-item';
import { CartItemRow } from '../../../entities/cart/ui/CartItemRow';
import { CartTotal } from '../CartTotal/CartTotal';
import styles from './CartPanel.module.css';

interface CartPanelProps {
  items: CartItem[];
  isOpen: boolean;
  onClose: () => void;
  onUpdateQuantity: (productId: number, quantity: number) => void;
  onRemove: (productId: number) => void;
}

export function CartPanel({ items, onClose, onUpdateQuantity, onRemove, isOpen }: CartPanelProps) {
  return (
    <section
      className={`${styles.panel} ${isOpen ? styles.open : styles.closed}`}
      aria-label="Shopping cart"
    >
      <div className={styles.header}>
        <h2 className={styles.title}>Shopping cart</h2>
        <button
          className={styles.closeButton}
          type="button"
          onClick={onClose}
          aria-label="Close cart"
        >
          ×
        </button>
      </div>

      {items.length === 0 ? (
        <p className={styles.empty}>Your cart is empty</p>
      ) : (
        <ul className={styles.list}>
          {items.map((item) => (
            <CartItemRow
              key={item.product.id}
              item={item}
              onUpdateQuantity={onUpdateQuantity}
              onRemove={onRemove}
            />
          ))}
        </ul>
      )}
      {items.length > 0 && <CartTotal />}
    </section>
  );
}
