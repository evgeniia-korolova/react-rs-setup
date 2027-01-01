import { RefreshIcon } from '../refresh-icon/RefreshIcon';
import styles from './RefreshButton.module.css';

interface RefreshButtonProps {
  onRefresh: () => void;
  isRefreshing: boolean;
  label: string;
}

export function RefreshButton({ onRefresh, isRefreshing, label }: RefreshButtonProps) {
  return (
    <button
      className={styles.button}
      type="button"
      onClick={onRefresh}
      disabled={isRefreshing}
      aria-busy={isRefreshing}
    >
      <RefreshIcon isSpinning={isRefreshing} />
      {label}
    </button>
  );
}
