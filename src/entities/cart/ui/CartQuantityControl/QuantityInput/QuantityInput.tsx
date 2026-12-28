import { useState } from 'react';
import styles from '../CartQuantityControl.module.css';

interface QuantityInputProps {
  quantity: number;
  onUpdateQuantity: (quantity: number) => void;
}

export function QuantityInput({ quantity, onUpdateQuantity }: QuantityInputProps) {
  const [value, setValue] = useState<string | null>(null);

  const handleChange = (nextValue: string) => {
    if (!/^\d*$/u.test(nextValue)) return;

    setValue(nextValue);
    const nextQuantity = Number(nextValue);

    if (Number.isInteger(nextQuantity) && nextQuantity >= 1) {
      onUpdateQuantity(nextQuantity);
      setValue(null);
    }
  };

  return (
    <input
      type="text"
      inputMode="numeric"
      className={styles.input}
      pattern="[0-9]*"
      value={value ?? String(quantity)}
      aria-label="Product quantity"
      onChange={(event) => handleChange(event.target.value)}
      onBlur={() => setValue(null)}
    />
  );
}
