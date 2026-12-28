import styles from './CartQuantityControl.module.css';
import { QuantityInput } from './QuantityInput/QuantityInput';

interface CartQuantityControlProps {
  quantity: number;
  onUpdateQuantity: (quantity: number) => void;
}

export function CartQuantityControl({ quantity, onUpdateQuantity }: CartQuantityControlProps) {
  const handleStep = (step: number) => {
    onUpdateQuantity(quantity + step);
  };

  return (
    <div className={styles.control}>
      <button
        type="button"
        className={styles.button}
        aria-label="Decrease quantity"
        disabled={quantity <= 1}
        onClick={() => handleStep(-1)}
      >
        −
      </button>

      <QuantityInput key={quantity} quantity={quantity} onUpdateQuantity={onUpdateQuantity} />

      <button
        type="button"
        className={styles.button}
        aria-label="Increase quantity"
        onClick={() => handleStep(1)}
      >
        +
      </button>
    </div>
  );
}
