import styles from './RefreshIcon.module.css';

interface RefreshIconProps {
  isSpinning: boolean;
}
export function RefreshIcon({ isSpinning }: RefreshIconProps) {
  return (
    <svg
      className={isSpinning ? styles.spinning : undefined}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 11a8 8 0 0 0-14.7-3L4 10" />
      <path d="M4 13a8 8 0 0 0 14.7 3L20 14" />
      <path d="M4 5v5h5" />
      <path d="M20 19v-5h-5" />
    </svg>
  );
}
