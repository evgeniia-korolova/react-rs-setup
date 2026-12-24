import { TrashIcon } from '../../../shared/ui/TrashIcon/TrashIcon';
import type { CartItem } from '../model/cart-item';
import styles from './CartItemRow.module.css';
import { CartQuantityControl } from './CartQuantityControl/CartQuantityControl';

interface CartItemRowProps {
  item: CartItem;
  onUpdateQuantity: (productId: number, quantity: number) => void;
  onRemove: (productId: number) => void;
}

export function CartItemRow({ item, onUpdateQuantity, onRemove }: CartItemRowProps) {
  const { product, quantity } = item;

  return (
    <li className={styles.item}>
      <img className={styles.image} src={product.imageUrl} alt="" />

      <div className={styles.details}>
        <div className={styles.topRow}>
          <h3 className={styles.productTitle}>{product.title}</h3>

          <button
            className={styles.removeButton}
            type="button"
            aria-label={`Remove ${product.title} from cart`}
            onClick={() => onRemove(product.id)}
          >
            <TrashIcon />
          </button>
        </div>

        <div className={styles.bottomRow}>
          <CartQuantityControl
            quantity={quantity}
            onUpdateQuantity={(nextQuantity) => onUpdateQuantity(product.id, nextQuantity)}
          />

          <p className={styles.price}>${product.price.toFixed(2)} / item</p>
        </div>

        <p className={styles.subtotal}>${(product.price * quantity).toFixed(2)}</p>
      </div>
    </li>
  );
}
