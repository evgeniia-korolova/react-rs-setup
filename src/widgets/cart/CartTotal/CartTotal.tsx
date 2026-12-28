import { selectCartTotal } from '../../../entities/cart/model/cart.selectors';
import { useCartStore } from '../../../entities/cart/model/cart.store';
import styles from './CartTotal.module.css';

export function CartTotal() {
  const total = useCartStore((state) => selectCartTotal(state.items));

  return <p className={styles.total}>Total: ${total.toFixed(2)}</p>;
}
